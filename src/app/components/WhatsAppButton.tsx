"use client";

export default function WhatsAppButton() {
  const phone = "201207420048"; // placeholder
  const text = encodeURIComponent("Hello from Lumière Beauty!");
  const href = `https://wa.me/${phone}?text=${text}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-6 left-6 z-[55] w-12 h-12 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-lg hover:opacity-95 transition-opacity"
      aria-label="Chat on WhatsApp"
    >
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="currentColor" className="w-6 h-6">
        <path d="M19.07 17.2c-.27-.13-1.58-.77-1.83-.86-.24-.09-.42-.13-.6.13-.18.27-.69.86-.85 1.03-.16.18-.31.2-.58.07-.27-.13-1.14-.42-2.17-1.34-.8-.71-1.34-1.58-1.5-1.85-.16-.27-.02-.41.11-.54.11-.11.27-.31.4-.46.13-.16.18-.27.27-.45.09-.18.05-.33-.02-.46-.07-.13-.6-1.45-.83-2-.22-.53-.45-.46-.6-.46h-.51c-.18 0-.45.07-.69.33-.24.27-.93.91-.93 2.21 0 1.3.95 2.55 1.08 2.73.14.18 1.86 2.85 4.5 3.99.63.27 1.12.43 1.5.55.63.2 1.2.17 1.65.1.5-.07 1.58-.65 1.8-1.28.22-.63.22-1.16.16-1.28-.07-.13-.24-.2-.5-.33z"/>
      </svg>
    </a>
  );
}

