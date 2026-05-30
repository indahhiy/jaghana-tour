export const WHATSAPP_NUMBER = "6281234567890";

export function createWhatsAppLink(message: string) {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}