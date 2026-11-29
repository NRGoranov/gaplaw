import nodemailer from 'nodemailer';
import { NextResponse } from 'next/server';
import { createContactSchema } from '@/lib/validations';
import type { ContactFormValues } from '@/lib/validations';
import type { Locale } from '@/lib/i18n';

export const runtime = 'nodejs';

const {
  SMTP_HOST,
  SMTP_PORT,
  SMTP_USER,
  SMTP_PASS,
  CONTACT_RECIPIENT,
  CONTACT_FROM,
} = process.env;

const fromAddress = CONTACT_FROM ?? CONTACT_RECIPIENT ?? 'no-reply@gaplaw.eu';
const recipientAddress = CONTACT_RECIPIENT ?? CONTACT_FROM;

const transporter =
  SMTP_HOST &&
  nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT ?? 587),
    secure: Number(SMTP_PORT) === 465,
    auth:
      SMTP_USER && SMTP_PASS
        ? {
            user: SMTP_USER,
            pass: SMTP_PASS,
          }
        : undefined,
  });

const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 5;
const GLOBAL_MAX = 30;
const MAX_BODY = 32_000;
const hits = new Map<string, number[]>();
let globalWindowStart = 0;
let globalCount = 0;

const oneLine = (value: string) => value.replace(/[\r\n]+/g, ' ').trim();

const clientIp = (request: Request) => {
  const forwarded = request.headers.get('x-forwarded-for');
  const first = forwarded?.split(',')[0]?.trim() ?? '';
  return first.length > 0 && first.length <= 64 ? first : 'local';
};

const pruneHits = (now: number) => {
  for (const [key, stamps] of hits) {
    const recent = stamps.filter((stamp) => now - stamp < WINDOW_MS);
    if (recent.length === 0) hits.delete(key);
    else hits.set(key, recent);
  }
};

// shortcut: ceiling is per process, move it to a shared store if more than one server accepts the form
const isLimited = (ip: string) => {
  const now = Date.now();
  if (now - globalWindowStart >= WINDOW_MS) {
    globalWindowStart = now;
    globalCount = 0;
    pruneHits(now);
  }
  if (globalCount >= GLOBAL_MAX) return true;
  const recent = (hits.get(ip) ?? []).filter((stamp) => now - stamp < WINDOW_MS);
  if (recent.length >= MAX_HITS) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  globalCount += 1;
  return false;
};

const readBody = async (request: Request) => {
  if (!request.body) return '';
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > MAX_BODY) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }
  const body = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    body.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return new TextDecoder().decode(body);
};

const originAllowed = (request: Request) => {
  const origin = request.headers.get('origin');
  if (!origin) return true;
  try {
    return new URL(origin).host === request.headers.get('host');
  } catch {
    return false;
  }
};

const buildSummary = (values: ContactFormValues) => {
  const phoneLine = values.phone ? `Телефон: ${oneLine(values.phone)}\n` : '';
  return `Това е запитване през публичния сайт. Мандат не е приет и проверка за конфликт не е правена.

Име: ${oneLine(values.name)}
Имейл: ${oneLine(values.email)}
${phoneLine}Тема: ${oneLine(values.subject)}
Език на формата: ${values.locale ?? 'bg'}

Съобщение:
${values.message}
`;
};

const acknowledgement = (locale: Locale) =>
  locale === 'en'
    ? `We received your message on the website of Goranova & Hristova – Alitchkova Law Firm.

It does not create a mandate and it is not a conflict check. If the firm can assist, it will reply to this address. Do not send documents or case facts until the firm has accepted the matter.

Goranova & Hristova – Alitchkova Law Firm
office@gaplaw.eu`
    : `Получихме съобщението ви през сайта на Адвокатско дружество Горанова и Христова-Аличкова.

То не създава договор за правна помощ и не е проверка за конфликт на интереси. Ако дружеството може да съдейства, ще отговори на този адрес. Не изпращайте документи или факти по казус, докато мандатът не бъде приет.

Адвокатско дружество Горанова и Христова-Аличкова
office@gaplaw.eu`;

export async function POST(request: Request) {
  if (!originAllowed(request)) {
    return NextResponse.json({ error: 'Заявката е отказана.' }, { status: 403 });
  }

  try {
    const raw = await readBody(request);
    if (raw === null) {
      return NextResponse.json({ error: 'Съобщението е твърде дълго.' }, { status: 413 });
    }

    let data: unknown;
    try {
      data = JSON.parse(raw) as unknown;
    } catch {
      return NextResponse.json({ error: 'Невалидни данни' }, { status: 400 });
    }
    const localeHint =
      typeof data === 'object' &&
      data !== null &&
      'locale' in data &&
      (data.locale === 'bg' || data.locale === 'en')
        ? data.locale
        : 'bg';
    const result = createContactSchema(localeHint).safeParse(data);

    if (!result.success) {
      return NextResponse.json(
        { error: 'Невалидни данни', issues: result.error.flatten().fieldErrors },
        { status: 400 },
      );
    }

    if (isLimited(clientIp(request))) {
      return NextResponse.json(
        { error: 'Твърде много опити. Изчакайте и опитайте отново.' },
        { status: 429 },
      );
    }

    if (!transporter || !recipientAddress) {
      return NextResponse.json(
        { error: 'Имейл услугата не е конфигурирана.' },
        { status: 500 },
      );
    }

    const locale: Locale = result.data.locale ?? localeHint;
    const subject = oneLine(result.data.subject).slice(0, 150);

    await transporter.sendMail({
      from: fromAddress,
      to: recipientAddress,
      replyTo: oneLine(result.data.email),
      subject: `Ново запитване: ${subject}`,
      text: buildSummary(result.data),
    });

    try {
      await transporter.sendMail({
        from: fromAddress,
        to: oneLine(result.data.email),
        subject: locale === 'en' ? 'Your message was received' : 'Получено запитване',
        text: acknowledgement(locale),
      });
    } catch (error) {
      console.error(
        'Contact receipt error',
        error instanceof Error ? error.message : 'unknown',
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error(
      'Contact form error',
      error instanceof Error ? error.message : 'unknown',
    );
    return NextResponse.json({ error: 'Възникна грешка' }, { status: 500 });
  }
}
