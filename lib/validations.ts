import { z } from 'zod';
import type { Locale } from '@/lib/i18n';

const messages = {
  bg: {
    nameRequired: 'Моля, представете се.',
    nameMin: 'Името трябва да съдържа поне 2 символа.',
    nameMax: 'Името е твърде дълго.',
    emailRequired: 'Посочете имейл за обратна връзка.',
    emailInvalid: 'Невалиден имейл адрес.',
    phoneInvalid: 'Телефонният номер не е валиден.',
    subjectRequired: 'Опишете темата на запитването.',
    subjectMin: 'Темата трябва да съдържа поне 5 символа.',
    subjectMax: 'Темата е твърде дълга.',
    messageRequired: 'Напишете как да се свържем с вас.',
    messageMin: 'Съобщението трябва да съдържа поне 20 символа.',
    messageMax: 'Съобщението е твърде дълго.',
  },
  en: {
    nameRequired: 'Please give your name.',
    nameMin: 'The name must be at least 2 characters.',
    nameMax: 'The name is too long.',
    emailRequired: 'Give an email address for the reply.',
    emailInvalid: 'That email address is not valid.',
    phoneInvalid: 'That phone number is not valid.',
    subjectRequired: 'Give the subject of the inquiry.',
    subjectMin: 'The subject must be at least 5 characters.',
    subjectMax: 'The subject is too long.',
    messageRequired: 'Write how we should get back to you.',
    messageMin: 'The message must be at least 20 characters.',
    messageMax: 'The message is too long.',
  },
} as const;

export const createContactSchema = (locale: Locale) => {
  const copy = messages[locale];
  return z.object({
    locale: z.enum(['bg', 'en']).optional(),
    name: z
      .string({ required_error: copy.nameRequired })
      .min(2, copy.nameMin)
      .max(120, copy.nameMax),
    email: z
      .string({ required_error: copy.emailRequired })
      .email(copy.emailInvalid),
    phone: z
      .string()
      .regex(/^[\d+\s()-]{6,20}$/, copy.phoneInvalid)
      .optional()
      .or(z.literal('').transform(() => undefined)),
    subject: z
      .string({ required_error: copy.subjectRequired })
      .min(5, copy.subjectMin)
      .max(150, copy.subjectMax),
    message: z
      .string({ required_error: copy.messageRequired })
      .min(20, copy.messageMin)
      .max(2000, copy.messageMax),
  });
};

export const contactFormSchema = createContactSchema('bg');

export type ContactFormValues = z.infer<typeof contactFormSchema>;
