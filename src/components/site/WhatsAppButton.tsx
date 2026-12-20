import { MessageCircle } from "lucide-react";

import { Button, type ButtonProps } from "@/components/ui/button";
import { whatsappLink } from "@/lib/site-config";

/** Opens a WhatsApp chat with a prefilled message. Renders nothing until a number is configured. */
export function WhatsAppButton({
  message,
  label = "Chat on WhatsApp",
  ...props
}: { message?: string; label?: string } & Omit<ButtonProps, "asChild" | "children">) {
  const href = whatsappLink(message);
  if (!href) return null;
  return (
    <Button asChild {...props}>
      <a href={href} target="_blank" rel="noopener noreferrer">
        <MessageCircle />
        {label}
      </a>
    </Button>
  );
}
