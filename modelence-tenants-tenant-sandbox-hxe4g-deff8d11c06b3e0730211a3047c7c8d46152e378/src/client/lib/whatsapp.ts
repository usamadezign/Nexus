export const WHATSAPP_NUMBER = '923090301000';

export function getWhatsAppUrl(text: string): string {
  const encodedText = encodeURIComponent(text);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedText}`;
}

export function openWhatsApp(text: string) {
  const url = getWhatsAppUrl(text);
  window.open(url, '_blank');
}
