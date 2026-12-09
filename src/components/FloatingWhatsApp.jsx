import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import { getWhatsAppHref, WHATSAPP_DEFAULT_MESSAGE } from "../utils/whatsapp";

export default function FloatingWhatsApp() {
  const href = getWhatsAppHref(WHATSAPP_DEFAULT_MESSAGE);

  return (
    <div className="fixed bottom-4 right-4 z-50 sm:bottom-6 sm:right-6">
      <motion.a
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.5 }}
        href={href}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="relative inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/30"
      >
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-30" />
        <FaWhatsapp size={28} className="relative" />
      </motion.a>
    </div>
  );
}
