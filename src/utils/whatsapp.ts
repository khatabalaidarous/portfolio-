export function sanitizePhoneDigits(phone: string): string {
  return phone.replace(/[^\d]/g, '');
}

export function buildWhatsAppUrl(phone: string, message?: string): string {
  const digits = sanitizePhoneDigits(phone);
  const base = digits ? `https://wa.me/${digits}` : 'https://wa.me/';
  if (!message || !message.trim()) {
    return base;
  }
  return `${base}?text=${encodeURIComponent(message.trim())}`;
}
