import { Button, type ButtonSize, type ButtonVariant } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { siteConfig } from "@/lib/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

type WhatsAppEnquiryActionProps = {
  label: string;
  message: string;
  /** Optional accessible name when the visible label is repeated in a list. */
  ariaLabel?: string;
  size?: ButtonSize;
  variant?: ButtonVariant;
  className?: string;
  pendingNote?: string;
};

const defaultPendingNote =
  "WhatsApp contact details will be available soon. Everything else on this site remains available to explore.";

/**
 * Renders an active wa.me enquiry link when a verified number is configured.
 * While the number is null, the CTA keeps its position and visual weight as an
 * honest, non-interactive contact-pending note rather than a dead control.
 */
export function WhatsAppEnquiryAction({
  label,
  message,
  ariaLabel,
  size = "md",
  variant,
  className,
  pendingNote = defaultPendingNote,
}: WhatsAppEnquiryActionProps) {
  const href = buildWhatsAppUrl(siteConfig.whatsappNumber, message);

  if (!href) {
    return (
      <div
        className={cn(
          "max-w-sm border border-charcoal/25 bg-ivory/70 px-5 py-4",
          className,
        )}
      >
        <p className="font-sans text-label uppercase text-charcoal">{label}</p>
        <p className="mt-2 text-small text-ink-muted">{pendingNote}</p>
      </div>
    );
  }

  return (
    <Button
      href={href}
      size={size}
      variant={variant}
      className={className}
      aria-label={ariaLabel}
      target="_blank"
      rel="noopener noreferrer"
    >
      {label}
      <span className="sr-only"> (opens in a new tab)</span>
    </Button>
  );
}
