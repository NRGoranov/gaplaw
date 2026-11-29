'use client';

import { useCallback, useState } from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import type { ContactFormValues } from '@/lib/validations';
import { createContactSchema } from '@/lib/validations';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';
import type { Locale } from '@/lib/i18n';
import { localizePath } from '@/lib/i18n';

const copy = {
  bg: {
    name: 'Име и фамилия',
    email: 'Имейл',
    phone: 'Телефон (по желание)',
    subject: 'Тема',
    message: 'Как да се свържем с вас',
    submit: 'Изпратете запитване',
    boundary:
      'Изпращането е молба за контакт. То не създава договор за правна помощ, не минава проверка за конфликт и не е адвокатска тайна. Не пишете документи, данни за здраве или данни за нарушения. Можете и да не изпращате нищо.',
    privacy: 'Лични данни и обмен на информация',
    success:
      'Съобщението е получено. То не създава договор за правна помощ. Ако можем да съдействаме, ще се свържем с вас до един работен ден.',
    error: 'Не успяхме да изпратим съобщението. Опитайте отново или ни потърсете директно.',
    failed: 'Нещо се обърка. Опитайте отново.',
  },
  en: {
    name: 'Name',
    email: 'Email',
    phone: 'Phone (optional)',
    subject: 'Subject',
    message: 'How we should reply',
    submit: 'Send the inquiry',
    boundary:
      'Sending this is a request for contact. It does not create a mandate, it is not a conflict check, and it is not attorney-client correspondence. Do not include documents, health data, or data about offences. You can also send nothing.',
    privacy: 'Personal data and messages',
    success:
      'The message was received. It does not create a mandate. If we can assist, we will reply within one working day.',
    error: 'The message was not sent. Try again, or contact the firm directly.',
    failed: 'Something went wrong. Try again.',
  },
} as const;

export const ContactForm = ({ locale }: { locale: Locale }) => {
  const t = copy[locale];
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(createContactSchema(locale)),
    defaultValues: { locale },
  });

  const onSubmit = useCallback(
    async (values: ContactFormValues) => {
      setStatus('idle');
      try {
        const response = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...values, locale }),
        });
        if (!response.ok) {
          throw new Error(t.failed);
        }
        setStatus('success');
        reset({ locale });
      } catch {
        setStatus('error');
      }
    },
    [locale, reset, t.failed],
  );

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-6 rounded-3xl border border-white/10 bg-surface/95 p-8 shadow-luxury backdrop-blur"
      noValidate
    >
      <div className="space-y-2">
        <label htmlFor="name" className="text-sm font-medium text-text-primary">
          {t.name}
        </label>
        <input
          id="name"
          type="text"
          autoComplete="name"
          {...register('name')}
          className="w-full rounded-2xl border border-white/20 bg-background-light px-4 py-3 text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-dark"
          aria-invalid={Boolean(errors.name)}
        />
        {errors.name && <p className="text-sm text-error">{errors.name.message}</p>}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="email" className="text-sm font-medium text-text-primary">
            {t.email}
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            {...register('email')}
            className="w-full rounded-2xl border border-white/20 bg-background-light px-4 py-3 text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-dark"
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email && <p className="text-sm text-error">{errors.email.message}</p>}
        </div>
        <div className="space-y-2">
          <label htmlFor="phone" className="text-sm font-medium text-text-primary">
            {t.phone}
          </label>
          <input
            id="phone"
            type="tel"
            autoComplete="tel"
            {...register('phone')}
            className="w-full rounded-2xl border border-white/20 bg-background-light px-4 py-3 text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-dark"
            aria-invalid={Boolean(errors.phone)}
          />
          {errors.phone && <p className="text-sm text-error">{errors.phone.message}</p>}
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="subject" className="text-sm font-medium text-text-primary">
          {t.subject}
        </label>
        <input
          id="subject"
          type="text"
          {...register('subject')}
          className="w-full rounded-2xl border border-white/20 bg-background-light px-4 py-3 text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-dark"
          aria-invalid={Boolean(errors.subject)}
        />
        {errors.subject && <p className="text-sm text-error">{errors.subject.message}</p>}
      </div>

      <div className="space-y-2">
        <label htmlFor="message" className="text-sm font-medium text-text-primary">
          {t.message}
        </label>
        <textarea
          id="message"
          rows={5}
          {...register('message')}
          className="w-full rounded-2xl border border-white/20 bg-background-light px-4 py-3 text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-dark"
          aria-invalid={Boolean(errors.message)}
        />
        {errors.message && <p className="text-sm text-error">{errors.message.message}</p>}
      </div>

      <p className="text-sm text-text-muted">
        {t.boundary}{' '}
        <Link
          href={localizePath(locale, '/privacy')}
          className="text-primary-dark underline-offset-2 hover:underline"
        >
          {t.privacy}
        </Link>
        .
      </p>

      <button
        type="submit"
        className="flex min-h-11 w-full items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-ink shadow-luxury transition hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-dark disabled:cursor-not-allowed disabled:opacity-70"
        disabled={isSubmitting}
      >
        {isSubmitting ? <LoadingSpinner /> : t.submit}
      </button>

      {status === 'success' && (
        <p className="rounded-2xl bg-primary-subtle p-4 text-sm text-primary-dark" role="status">
          {t.success}
        </p>
      )}
      {status === 'error' && (
        <p className="rounded-2xl bg-error/10 p-4 text-sm text-error" role="alert">
          {t.error}
        </p>
      )}
    </form>
  );
};
