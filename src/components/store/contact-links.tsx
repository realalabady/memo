import type { StorefrontSettings } from "@/lib/types";

/** Support email + phone as mailto/tel links; renders nothing when both are empty. */
export function ContactLinks({ contact, title, className, linkClassName }: { contact: StorefrontSettings["contact"]; title: string; className?: string; linkClassName?: string }) {
  if (!contact.email && !contact.phone) return null;
  return (
    <div className={className}>
      <p className="mb-3 text-[10px] uppercase tracking-[0.2em] opacity-60">{title}</p>
      <ul className="space-y-2.5">
        {contact.email && (
          <li>
            <a dir="ltr" href={`mailto:${contact.email}`} className={linkClassName}>{contact.email}</a>
          </li>
        )}
        {contact.phone && (
          <li>
            <a dir="ltr" href={`tel:${contact.phone.replace(/[^\d+]/g, "")}`} className={linkClassName}>{contact.phone}</a>
          </li>
        )}
      </ul>
    </div>
  );
}
