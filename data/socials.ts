import type { ComponentType } from "react";

export type Social = {
  label: string;
  href: string;
  Icon: ComponentType<{ className?: string }>;
};

/* Unmuted's OWN profile links. Empty on purpose: the footer and /start used to
   link the LinkedIn / X / Instagram icons to each platform's home page, and
   there is no confirmed Unmuted profile URL anywhere in the codebase to
   replace them with. Nothing is guessed. To bring the icons back, add real
   URLs here, e.g.

     import { LinkedInIcon } from "@/components/BrandIcons";
     { label: "LinkedIn", href: "https://www.linkedin.com/company/<real-slug>", Icon: LinkedInIcon },

   (BrandIcons.tsx also exports XIcon, InstagramIcon, YouTubeIcon.) The footer
   shows the icon row only when this list is non-empty. */
export const SOCIALS: Social[] = [];
