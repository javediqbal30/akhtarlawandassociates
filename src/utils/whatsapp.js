export const WHATSAPP_NUMBER_E164 = "923007535050"; // country code + number, no + or spaces
export const WHATSAPP_DISPLAY = "03007535050"; // how the number should appear to users
export const WHATSAPP_DEFAULT_MESSAGE = "Hi, I would like to know more about your services.";

export function getWhatsAppHref(message = WHATSAPP_DEFAULT_MESSAGE, number = WHATSAPP_NUMBER_E164) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export default { WHATSAPP_NUMBER_E164, WHATSAPP_DISPLAY, WHATSAPP_DEFAULT_MESSAGE, getWhatsAppHref };
