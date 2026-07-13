import { Instagram, Facebook, MessageCircle } from "lucide-react";
import { TikTokIcon } from "@/components/icons/TikTokIcon";
import { getWhatsAppUrlForService, salonSocial } from "@/data/site-contact";
import { cn } from "@/lib/utils";

type SocialLink = {
  Icon: React.ComponentType<{ size?: number }>;
  label: string;
  href: string;
};

const socialLinks: SocialLink[] = [
  { Icon: Instagram, label: "Instagram", href: salonSocial.instagram },
  ...(salonSocial.facebook
    ? [{ Icon: Facebook, label: "Facebook", href: salonSocial.facebook }]
    : []),
  { Icon: TikTokIcon, label: "TikTok", href: salonSocial.tiktok },
  { Icon: MessageCircle, label: "WhatsApp", href: getWhatsAppUrlForService() },
];

type SocialLinksProps = {
  variant?: "hero" | "footer";
  className?: string;
};

export function SocialLinks({ variant = "footer", className }: SocialLinksProps) {
  const isHero = variant === "hero";

  return (
    <div
      className={cn(
        "flex flex-wrap items-center",
        isHero ? "gap-3" : "gap-3",
        className,
      )}
    >
      {socialLinks.map(({ Icon, label, href }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          title={label}
          className={cn(
            "inline-flex items-center justify-center rounded-full transition-all duration-300",
            isHero
              ? "h-12 w-12 border border-ivory/40 bg-ivory/15 text-ivory shadow-soft backdrop-blur-sm hover:-translate-y-0.5 hover:border-gold hover:bg-gold hover:text-charcoal md:h-14 md:w-14"
              : "h-12 w-12 border border-ivory/25 bg-ivory/5 text-ivory hover:-translate-y-0.5 hover:border-gold hover:bg-gold/15 hover:text-gold",
          )}
        >
          <Icon size={isHero ? 22 : 20} />
        </a>
      ))}
    </div>
  );
}
