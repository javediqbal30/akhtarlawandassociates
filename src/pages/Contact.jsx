import { useState } from "react";
import { useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiMail,
  FiPhoneCall,
  FiInstagram,
  FiMapPin,
  FiCheck,
  FiSend,
} from "react-icons/fi";
import Eyebrow from "../components/Eyebrow";
import Seo from "../components/Seo";
import { pageSeo } from "../data/seoMeta";
import { breadcrumbSchema } from "../lib/seo";
import { getWhatsAppHref, WHATSAPP_DISPLAY } from "../utils/whatsapp";
import services from "../data/services";

import { validateContactForm } from "../utils/validation";

const buildWhatsAppMessage = ({ name, phone, service, message }) =>
  [
    "*New Website Enquiry*",
    "",
    "*Name:*",
    name,
    "",
    "*Phone:*",
    phone,
    "",
    "*Service:*",
    service || "Not specified",
    "",
    "*Message:*",
    message,
  ].join("\n");

export default function Contact() {
  const location = useLocation();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: location.state?.service || "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const validate = () => {
    const { valid, errors: e } = validateContactForm(form);
    setErrors(e);
    return valid;
  };

  const handleSubmit = (ev) => {
    ev.preventDefault();
    if (!validate()) return;

    setErrors((prev) => ({ ...prev, submit: undefined }));

    const href = getWhatsAppHref(buildWhatsAppMessage(form));
    window.open(href, "_blank", "noopener,noreferrer");
    setSent(true);
    setForm({ name: "", phone: "", service: "", message: "" });
    setErrors({});
  };

  return (
    <div className="pt-28 bg-brand-top">
      <Seo
        title={pageSeo.contact.title}
        description={pageSeo.contact.description}
        path="/contact"
        jsonLd={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
      <section className="relative overflow-hidden py-6 pt-4 md:py-8">
        <div className="absolute inset-0 bg-noise pointer-events-none" />
        <div className="max-w-4xl mx-auto px-5 md:px-8 relative text-center">
          {/* <Eyebrow dark>Get in touch</Eyebrow> */}
          <h1 className="font-display text-2xl md:text-4xl font-semibold text-paper leading-[1.1]">
            Tell us what's on your desk,
            <span className="text-gold-gradient italic"> or your notice.</span>
          </h1>
          <p className="mt-3 text-paper/75 max-w-xl mx-auto leading-relaxed text-sm md:text-base">
            Share a few details below. You'll hear back directly from Advocate
            Jawad, usually the same day.
          </p>
        </div>
      </section>

      <section className="bg-paper py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-5 md:px-8 grid lg:grid-cols-[1fr_1.1fr] gap-14">
          {/* INFO */}
          <div>
            <h2 className="font-display text-2xl md:text-3xl font-semibold text-ink mb-8">
              Reach us directly
            </h2>
            <div className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 p-5 rounded-xl bg-white border border-forest/8 transition-colors">
                <div className="flex items-center gap-4 flex-1 min-w-0">
                  <span className="w-11 h-11 rounded-full bg-forest text-lime flex items-center justify-center shrink-0">
                    <FiPhoneCall size={17} />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase tracking-wide text-stone">
                      Call / WhatsApp
                    </p>
                    <p className="font-display text-lg text-ink">{WHATSAPP_DISPLAY}</p>
                  </div>
                </div>
                <div className="flex gap-3 shrink-0">
                  <a
                    href={getWhatsAppHref()}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] text-white px-4 py-2 text-sm font-semibold"
                    aria-label="Open WhatsApp chat"
                  >
                    WhatsApp
                  </a>
                  <a
                    href="tel:03007535050"
                    className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 rounded-full border border-forest/15 px-4 py-2 text-sm"
                  >
                    Call
                  </a>
                </div>
              </div>
              <a
                href="mailto:advjawadch@gmail.com"
                className="flex items-center gap-4 p-5 rounded-xl bg-white border border-forest/8 hover:border-lime/50 transition-colors"
              >
                <span className="w-11 h-11 rounded-full bg-forest text-lime flex items-center justify-center shrink-0">
                  <FiMail size={17} />
                </span>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wide text-stone">
                    Email
                  </p>
                  <p className="font-display text-lg text-ink break-all">
                    advjawadch@gmail.com
                  </p>
                </div>
              </a>
              <a
                href="https://instagram.com/akht_arlaw"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 p-5 rounded-xl bg-white border border-forest/8 hover:border-lime/50 transition-colors"
              >
                <span className="w-11 h-11 rounded-full bg-forest text-lime flex items-center justify-center shrink-0">
                  <FiInstagram size={17} />
                </span>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wide text-stone">
                    Instagram
                  </p>
                  <p className="font-display text-lg text-ink">@akht_arlaw</p>
                </div>
              </a>
            </div>
          </div>

          {/* FORM */}
          <div className="relative">
            <div className="mb-6 rounded-3xl border border-forest/10 bg-forest/5 p-5 text-sm text-stone">
              Your personal details are used only for your service and filing.
              We do not share them with third parties or family members.
            </div>
            <AnimatePresence mode="wait">
              {!sent ? (
                <motion.form
                  key="form"
                  exit={{ opacity: 0, y: -10 }}
                  onSubmit={handleSubmit}
                  noValidate
                  className="bg-white rounded-2xl p-8 md:p-10 border border-forest/8 space-y-5"
                >
                  <div>
                    <label htmlFor="contact-name" className="font-mono text-xs uppercase tracking-wide text-stone">
                      Name
                    </label>
                    <input
                      id="contact-name"
                      aria-invalid={errors.name ? "true" : "false"}
                      aria-describedby={errors.name ? "error-name" : undefined}
                      required
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      type="text"
                      className={`mt-2 w-full rounded-lg border px-4 py-3 bg-paper/60 focus:outline-none focus:ring-2 focus:ring-lime/60 ${errors.name ? "border-red-400" : "border-forest/15"}`}
                      placeholder="Your full name"
                    />
                    {errors.name && (
                      <p id="error-name" className="text-red-500 text-xs mt-1">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-phone" className="font-mono text-xs uppercase tracking-wide text-stone">
                      Phone
                    </label>
                    <input
                      id="contact-phone"
                      aria-invalid={errors.phone ? "true" : "false"}
                      aria-describedby={errors.phone ? "error-phone" : undefined}
                      required
                      value={form.phone}
                      onChange={(e) =>
                        setForm({ ...form, phone: e.target.value })
                      }
                      type="tel"
                      className={`mt-2 w-full rounded-lg border px-4 py-3 bg-paper/60 focus:outline-none focus:ring-2 focus:ring-lime/60 ${errors.phone ? "border-red-400" : "border-forest/15"}`}
                      placeholder="03XX-XXXXXXX"
                    />
                    {errors.phone && (
                      <p id="error-phone" className="text-red-500 text-xs mt-1">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="font-mono text-xs uppercase tracking-wide text-stone">
                      Service you need
                    </label>
                    <select
                      value={form.service}
                      onChange={(e) =>
                        setForm({ ...form, service: e.target.value })
                      }
                      className="mt-2 w-full rounded-lg border border-forest/15 px-4 py-3 bg-paper/60 focus:outline-none focus:ring-2 focus:ring-lime/60"
                    >
                      <option value="">Select a service (optional)</option>
                      {services.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="font-mono text-xs uppercase tracking-wide text-stone">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      aria-invalid={errors.message ? "true" : "false"}
                      aria-describedby={errors.message ? "error-message" : undefined}
                      required
                      value={form.message}
                      onChange={(e) =>
                        setForm({ ...form, message: e.target.value })
                      }
                      rows={4}
                      className={`mt-2 w-full rounded-lg border px-4 py-3 bg-paper/60 focus:outline-none focus:ring-2 focus:ring-lime/60 ${errors.message ? "border-red-400" : "border-forest/15"}`}
                      placeholder="Briefly describe your tax return, notice, or registration need"
                    />
                    {errors.message && (
                      <p id="error-message" className="text-red-500 text-xs mt-1">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 bg-forest text-lime px-6 py-4 rounded-full font-mono text-sm font-semibold tracking-wide hover:bg-ink transition-colors"
                  >
                    Send on WhatsApp
                    <FiSend size={15} />
                  </button>
                  <p className="text-stone text-xs text-center">
                    Your details will open in WhatsApp as a ready-to-send
                    message to {WHATSAPP_DISPLAY}.
                  </p>
                  {errors.submit && (
                    <p className="text-red-500 text-xs text-center mt-2">
                      {errors.submit}
                    </p>
                  )}
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white rounded-2xl p-10 border border-lime/40 text-center flex flex-col items-center"
                >
                  <span className="w-16 h-16 rounded-full bg-lime/15 text-forest flex items-center justify-center mb-5">
                    <FiCheck size={28} />
                  </span>
                  <h3 className="font-display text-2xl text-ink mb-2">
                    WhatsApp opened
                  </h3>
                  <p className="text-stone text-sm max-w-xs">
                    Your enquiry is ready in WhatsApp. Just press send. If it did not
                    open, message us directly at {WHATSAPP_DISPLAY}.
                  </p>
                  <button
                    onClick={() => setSent(false)}
                    className="mt-6 text-forest font-mono text-xs uppercase tracking-wide underline"
                  >
                    Back to form
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>
    </div>
  );
}
