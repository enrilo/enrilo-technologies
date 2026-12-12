import TrackedLink from "@/components/TrackedLink";

/**
 * Floating WhatsApp button, fixed to the bottom-right corner of every page.
 * Opens a chat with the business number set in NEXT_PUBLIC_WHATSAPP_NUMBER
 * (digits only, with country code, e.g. 919876543210). Renders nothing if the
 * number is not set.
 */
const number = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "").replace(/\D/g, "");
const prefill = "Hi Enrilo Technologies, I'd like to know more.";

export default function WhatsAppButton() {
  if (!number) return null;

  const href = `https://wa.me/${number}?text=${encodeURIComponent(prefill)}`;

  return (
    <TrackedLink
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      title="Chat with us on WhatsApp"
      event="whatsapp_click"
      className="fixed bottom-4 right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-ink/30 transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366] sm:bottom-6 sm:right-6"
    >
      <svg viewBox="0 0 32 32" aria-hidden="true" className="h-8 w-8 fill-current">
        <path d="M16.004 3C8.82 3 3 8.82 3 16.004c0 2.29.6 4.528 1.74 6.5L3 29l6.66-1.746a12.96 12.96 0 0 0 6.344 1.62h.005C23.19 28.874 29 23.054 29 15.87 29 8.82 23.19 3 16.004 3Zm0 23.68h-.004a10.77 10.77 0 0 1-5.49-1.503l-.394-.234-3.953 1.037 1.055-3.853-.257-.395a10.73 10.73 0 0 1-1.646-5.728c0-5.95 4.84-10.79 10.694-10.79 5.85 0 10.69 4.84 10.69 10.656 0 5.95-4.84 10.81-10.695 10.81Zm5.866-8.08c-.322-.161-1.904-.94-2.199-1.047-.295-.107-.51-.161-.725.161-.214.322-.832 1.047-1.02 1.262-.188.214-.375.241-.697.08-.322-.161-1.36-.501-2.59-1.598-.957-.854-1.603-1.909-1.791-2.231-.188-.322-.02-.496.141-.656.145-.144.322-.375.483-.563.161-.188.214-.322.322-.536.107-.214.054-.402-.027-.563-.08-.161-.725-1.747-.993-2.392-.262-.628-.527-.543-.725-.553l-.617-.011a1.183 1.183 0 0 0-.859.402c-.295.322-1.127 1.101-1.127 2.686 0 1.585 1.154 3.117 1.315 3.332.161.214 2.27 3.466 5.5 4.86.769.332 1.369.53 1.837.679.772.245 1.474.21 2.029.128.619-.092 1.904-.778 2.173-1.53.268-.751.268-1.395.188-1.53-.08-.134-.295-.214-.617-.375Z" />
      </svg>
    </TrackedLink>
  );
}
