// Testable validation helpers for contact form
export function validateEmail(email) {
  if (!email) return false;
  // simple email regex suitable for validation (not RFC-perfect)
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function validatePhone(phone) {
  if (!phone) return false;
  const digits = phone.replace(/[^0-9]/g, "");
  return digits.length >= 7 && digits.length <= 15;
}

export function validateContactForm(form) {
  const errors = {};
  if (!form.name || !form.name.trim()) errors.name = "Please enter your name";
  else if (form.name.trim().length < 2) errors.name = "Enter a valid name";

  if (!form.phone || !form.phone.trim()) errors.phone = "Please enter a phone number";
  else if (!validatePhone(form.phone))
    errors.phone = "Enter a valid phone number in international format, e.g. +92 300 7535050";

  if (!form.message || !form.message.trim()) errors.message = "Tell us briefly what you need";
  else if (form.message.trim().length < 10) errors.message = "Message is too short";

  return { valid: Object.keys(errors).length === 0, errors };
}

export default { validateEmail, validatePhone, validateContactForm };
