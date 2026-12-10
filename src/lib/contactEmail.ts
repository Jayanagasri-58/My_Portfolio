export interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactValidationResult {
  valid: boolean;
  error?: string;
  trimmed: ContactFormValues;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Validates and trims all contact form fields before building any email compose URL.
 */
export function validateContactForm(values: ContactFormValues): ContactValidationResult {
  const trimmed: ContactFormValues = {
    name: values.name.trim(),
    email: values.email.trim(),
    subject: values.subject.trim(),
    message: values.message.trim(),
  };

  if (!trimmed.name || !trimmed.email || !trimmed.subject || !trimmed.message) {
    return {
      valid: false,
      error: "Please fill in your name, email, subject, and message before continuing.",
      trimmed,
    };
  }

  if (!EMAIL_REGEX.test(trimmed.email)) {
    return {
      valid: false,
      error: "Please enter a valid email address.",
      trimmed,
    };
  }

  return { valid: true, trimmed };
}

/**
 * Formats the visitor's contact details into a clean plain-text email body.
 */
export function formatContactEmailBody(values: ContactFormValues): string {
  return [
    `Name: ${values.name}`,
    `Email: ${values.email}`,
    "",
    values.message,
  ].join("\n");
}

/**
 * Builds an RFC-friendly mailto: URL using percent-encoding (%20 for spaces).
 */
export function buildMailtoUrl(recipient: string, values: ContactFormValues): string {
  const subject = values.subject || "Portfolio Inquiry";
  const body =
    values.name || values.email || values.message
      ? formatContactEmailBody(values)
      : "Hi Jaya,";

  return `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/**
 * Builds a Gmail web compose URL pre-filled with recipient, subject, and formatted body.
 */
export function buildGmailComposeUrl(recipient: string, values: ContactFormValues): string {
  const body = formatContactEmailBody(values);
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    recipient
  )}&su=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(body)}`;
}

/**
 * Builds an Outlook web compose URL pre-filled with recipient, subject, and formatted body.
 */
export function buildOutlookComposeUrl(recipient: string, values: ContactFormValues): string {
  const body = formatContactEmailBody(values);
  return `https://outlook.office.com/mail/deeplink/compose?to=${encodeURIComponent(
    recipient
  )}&subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(body)}`;
}
