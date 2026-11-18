/**
 * Public-register facts only the firm can confirm.
 * The legal notice prints a value when it is non-empty and omits it otherwise.
 * Do not put a guessed roll number or VAT ID here.
 */
export const complianceFacts = {
  /** Entry in the Sofia Bar register. Electronic Commerce Act art. 4(1)(5). */
  rollNumber: '',
  /** VAT number, only if the firm is registered under the VAT Act. Art. 4(1)(8). */
  vatId: '',
} as const;
