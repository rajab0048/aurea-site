import { MessageCircle } from "lucide-react";

export const PHONE = "92XXXXXXXXXX"; // client ka number, bina + aur 0 ke

export const waLink = (text) =>
  `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;

export default function WhatsAppButton() {
  return (
    <a
      href={waLink("Hi Aurea by A&A! I'd like to know more.")}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-lg"
    >
      <MessageCircle size={26} />
    </a>
  );
}