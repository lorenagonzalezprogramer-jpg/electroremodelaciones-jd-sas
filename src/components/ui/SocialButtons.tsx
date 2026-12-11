"use client";

interface SocialButtonsProps {
  whatsappMessage?: string;
  compact?: boolean;
}

function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M20.52 3.48A11.82 11.82 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.6 5.96L0 24l6.33-1.66a11.84 11.84 0 0 0 5.73 1.46h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42Zm-8.45 18.3h-.01a9.85 9.85 0 0 1-5.02-1.37l-.36-.21-3.76.99 1-3.66-.24-.38a9.83 9.83 0 0 1-1.51-5.25c0-5.44 4.43-9.87 9.88-9.87 2.64 0 5.12 1.03 6.98 2.9a9.82 9.82 0 0 1 2.89 6.98c0 5.44-4.43 9.87-9.87 9.87Zm5.42-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.05 1.02-1.05 2.5 0 1.47 1.07 2.9 1.22 3.1.15.2 2.11 3.22 5.11 4.52.71.31 1.27.49 1.7.63.72.23 1.37.2 1.89.12.58-.09 1.76-.72 2.01-1.41.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
    </svg>
  );
}

function FacebookIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M22.675 0H1.325C.593 0 0 .593 0 1.325v21.351C0 23.407.593 24 1.325 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116c.73 0 1.323-.593 1.323-1.325V1.325C24 .593 23.407 0 22.675 0Z" />
    </svg>
  );
}

function InstagramIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069ZM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0Zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881Z" />
    </svg>
  );
}

function TikTokIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.04-.1Z" />
    </svg>
  );
}

export function SocialButtons({
  whatsappMessage = "Hola Electroremodelaciones JD SAS, quiero solicitar una cotización.",
  compact = false,
}: SocialButtonsProps) {
  const wa1 = process.env.NEXT_PUBLIC_WHATSAPP_1 || "573102294121";
  const wa2 = process.env.NEXT_PUBLIC_WHATSAPP_2 || "573204838819";
  const wa1Label = process.env.NEXT_PUBLIC_WHATSAPP_1_LABEL || "310 229 4121";
  const wa2Label = process.env.NEXT_PUBLIC_WHATSAPP_2_LABEL || "320 483 8819";

  const fbUrl = process.env.NEXT_PUBLIC_FACEBOOK_URL || "https://www.facebook.com/";
  const igUrl = process.env.NEXT_PUBLIC_INSTAGRAM_URL || "https://www.instagram.com/";
  const ttUrl = process.env.NEXT_PUBLIC_TIKTOK_URL || "https://www.tiktok.com/";

  const encodedMsg = encodeURIComponent(whatsappMessage);
  const sizeClass = compact ? "h-9 w-9" : "h-11 w-11";
  const iconClass = compact ? "h-4 w-4" : "h-5 w-5";

  return (
    <div className="flex flex-wrap items-center gap-3">
      <a
        href={`https://wa.me/${wa1}?text=${encodedMsg}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`WhatsApp ${wa1Label}`}
        title={`WhatsApp: ${wa1Label}`}
        className={`inline-flex ${sizeClass} items-center justify-center rounded-full bg-emerald-600 text-white shadow-xs transition hover:scale-105 hover:bg-emerald-700`}
      >
        <WhatsAppIcon className={iconClass} />
      </a>

      <a
        href={`https://wa.me/${wa2}?text=${encodedMsg}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`WhatsApp ${wa2Label}`}
        title={`WhatsApp: ${wa2Label}`}
        className={`inline-flex ${sizeClass} items-center justify-center rounded-full bg-emerald-700 text-white shadow-xs transition hover:scale-105 hover:bg-emerald-800`}
      >
        <WhatsAppIcon className={iconClass} />
      </a>

      <a
        href={fbUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Facebook"
        title="Facebook"
        className={`inline-flex ${sizeClass} items-center justify-center rounded-full bg-blue-700 text-white shadow-xs transition hover:scale-105 hover:bg-blue-800`}
      >
        <FacebookIcon className={iconClass} />
      </a>

      <a
        href={igUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Instagram"
        title="Instagram"
        className={`inline-flex ${sizeClass} items-center justify-center rounded-full bg-sky-600 text-white shadow-xs transition hover:scale-105 hover:bg-sky-700`}
      >
        <InstagramIcon className={iconClass} />
      </a>

      <a
        href={ttUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="TikTok"
        title="TikTok"
        className={`inline-flex ${sizeClass} items-center justify-center rounded-full bg-slate-900 text-white shadow-xs transition hover:scale-105 hover:bg-slate-800`}
      >
        <TikTokIcon className={iconClass} />
      </a>
    </div>
  );
}
