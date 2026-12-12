"use client";

import { useEffect, useRef, useState } from "react";
import { trackEvent } from "@/lib/analytics";

/**
 * Floating WhatsApp button, fixed to the bottom-right corner of every page.
 *
 * Clicking it opens a small popup in two steps:
 *   1. the visitor enters their name;
 *   2. they edit a pre-filled message that includes their name.
 * The Send button then opens a WhatsApp chat with the business number set in
 * NEXT_PUBLIC_WHATSAPP_NUMBER (digits only, with country code, e.g.
 * 919876543210), carrying their message. Renders nothing if the number is not set.
 */
const number = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "").replace(/\D/g, "");
const defaultMessage = (name) => `Hi Enrilo Technologies, I'm ${name}. I'd like to know more.`;

function WhatsAppIcon({ className }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={`fill-current ${className}`}>
      <path d="M16.004 3C8.82 3 3 8.82 3 16.004c0 2.29.6 4.528 1.74 6.5L3 29l6.66-1.746a12.96 12.96 0 0 0 6.344 1.62h.005C23.19 28.874 29 23.054 29 15.87 29 8.82 23.19 3 16.004 3Zm0 23.68h-.004a10.77 10.77 0 0 1-5.49-1.503l-.394-.234-3.953 1.037 1.055-3.853-.257-.395a10.73 10.73 0 0 1-1.646-5.728c0-5.95 4.84-10.79 10.694-10.79 5.85 0 10.69 4.84 10.69 10.656 0 5.95-4.84 10.81-10.695 10.81Zm5.866-8.08c-.322-.161-1.904-.94-2.199-1.047-.295-.107-.51-.161-.725.161-.214.322-.832 1.047-1.02 1.262-.188.214-.375.241-.697.08-.322-.161-1.36-.501-2.59-1.598-.957-.854-1.603-1.909-1.791-2.231-.188-.322-.02-.496.141-.656.145-.144.322-.375.483-.563.161-.188.214-.322.322-.536.107-.214.054-.402-.027-.563-.08-.161-.725-1.747-.993-2.392-.262-.628-.527-.543-.725-.553l-.617-.011a1.183 1.183 0 0 0-.859.402c-.295.322-1.127 1.101-1.127 2.686 0 1.585 1.154 3.117 1.315 3.332.161.214 2.27 3.466 5.5 4.86.769.332 1.369.53 1.837.679.772.245 1.474.21 2.029.128.619-.092 1.904-.778 2.173-1.53.268-.751.268-1.395.188-1.53-.08-.134-.295-.214-.617-.375Z" />
    </svg>
  );
}

export default function WhatsAppButton() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState("name"); // "name" | "message"
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const nameRef = useRef(null);
  const messageRef = useRef(null);
  const toggleRef = useRef(null);

  // Focus the current step's field; close the popup on Escape.
  useEffect(() => {
    if (!open) return;
    if (step === "name") {
      nameRef.current?.focus();
    } else {
      const el = messageRef.current;
      el?.focus();
      el?.setSelectionRange(el.value.length, el.value.length);
    }

    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, step]);

  if (!number) return null;

  const trimmedName = name.trim();
  const trimmedMessage = message.trim();

  function toggle() {
    if (!open) trackEvent("whatsapp_open");
    setOpen((v) => !v);
  }

  function continueWithName(e) {
    e.preventDefault();
    if (!trimmedName) return;
    setMessage(defaultMessage(trimmedName));
    setStep("message");
  }

  function send(e) {
    e.preventDefault();
    if (!trimmedMessage) return;
    trackEvent("whatsapp_click");
    const href = `https://wa.me/${number}?text=${encodeURIComponent(trimmedMessage)}`;
    window.open(href, "_blank", "noopener,noreferrer");
    setOpen(false);
  }

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      {open && (
        <div
          id="whatsapp-popup"
          role="dialog"
          aria-label="Send us a WhatsApp message"
          className="w-[calc(100vw-2rem)] max-w-sm overflow-hidden rounded-2xl bg-paper shadow-ink/30 shadow-2xl"
        >
          <div className="flex items-center justify-between gap-3 bg-[#075E54] px-4 py-3 text-white">
            <div className="flex items-center gap-2">
              <WhatsAppIcon className="h-6 w-6" />
              <span className="font-medium">Chat with us on WhatsApp</span>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close"
              className="cursor-pointer rounded-full p-1 leading-none text-white/80 transition-colors hover:bg-white/10 hover:text-white"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-none stroke-current" strokeWidth="2" strokeLinecap="round">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>

          {step === "name" ? (
            <form onSubmit={continueWithName} className="flex flex-col gap-3 p-4">
              <label htmlFor="whatsapp-name" className="text-sm text-slate">
                Before we start, what&apos;s your name?
              </label>
              <input
                id="whatsapp-name"
                ref={nameRef}
                type="text"
                autoComplete="name"
                maxLength={80}
                placeholder="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-xl border border-paper2 text-ink bg-white px-3 py-2 outline-none focus:border-[#25D366] focus:ring-2 focus:ring-[#25D366]/30"
              />
              <button
                type="submit"
                disabled={!trimmedName}
                className="cursor-pointer rounded-full bg-[#25D366] px-4 py-2.5 font-medium text-white transition-colors hover:bg-[#1ebe5b] disabled:cursor-not-allowed disabled:opacity-50"
              >
                Continue
              </button>
            </form>
          ) : (
            <form onSubmit={send} className="flex flex-col gap-3 p-4">
              <label htmlFor="whatsapp-message" className="text-sm text-slate">
                Edit your message, then press Send to continue in WhatsApp.
              </label>
              <textarea
                id="whatsapp-message"
                ref={messageRef}
                rows={4}
                maxLength={1000}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full resize-none rounded-xl border border-paper2 text-ink bg-white px-3 py-2 outline-none focus:border-[#25D366] focus:ring-2 focus:ring-[#25D366]/30"
              />
              <button
                type="submit"
                disabled={!trimmedMessage}
                className="cursor-pointer flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 py-2.5 font-medium text-white transition-colors hover:bg-[#1ebe5b] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Send on WhatsApp
              </button>
              <button
                type="button"
                onClick={() => setStep("name")}
                className="cursor-pointer self-center bg-transparent p-0 text-sm text-slate underline underline-offset-2"
              >
                Not {trimmedName}? Change name
              </button>
            </form>
          )}
        </div>
      )}

      <button
        type="button"
        ref={toggleRef}
        onClick={toggle}
        aria-label={open ? "Close WhatsApp chat" : "Chat with us on WhatsApp"}
        aria-expanded={open}
        aria-controls="whatsapp-popup"
        title="Chat with us on WhatsApp"
        className="cursor-pointer flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
      >
        <WhatsAppIcon className="h-8 w-8" />
      </button>
    </div>
  );
}
