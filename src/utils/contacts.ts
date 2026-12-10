import { CONTACT_HREF_PREFIXES, REG_EXP_PATTERNS, SPECIAL_CHARS } from "../constants";

/** "hello@skillbirdge.com" → "mailto:hello@skillbirdge.com" */
export const getEmailHref = (email: string): string => `${CONTACT_HREF_PREFIXES.email}${email.trim()}`;

/** "+91 91813 23 2309" → "tel:+9191813232309": digits only, the leading "+" is kept. */
export const getPhoneHref = (phone: string): string => {
  const digits = phone.replace(REG_EXP_PATTERNS.nonDigits, "");
  const plusSign = phone.trim().startsWith(SPECIAL_CHARS.plus) ? SPECIAL_CHARS.plus : "";

  return `${CONTACT_HREF_PREFIXES.phone}${plusSign}${digits}`;
};
