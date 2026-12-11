"use client";

import { MessageCircle } from "lucide-react";

interface WhatsAppButtonProps {
  label?: string;
  className?: string;
  message?: string;
}

export function WhatsAppButton({
  label = "Hablar por WhatsApp",
  className = "",
  message = "Hola, quiero solicitar una cotización con Electroremodelaciones JD SAS.",
}: WhatsAppButtonProps) {
  const href = `https://wa.me/573102294121?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-lg border border-emerald-600/30 bg-emerald-600 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-500 ${className}`}
    >
      <MessageCircle className="h-4 w-4 shrink-0" />
      <span>{label}</span>
    </a>
  );
}
