export const SITE_URL = "https://rosers.se";

export const contact = {
  email: "bengt@rosers.se",
  phone: "+46 (0) 70 520 35 73",
  phoneHref: "tel:+46705203573",
};

export const socials = [
  { name: "Instagram", href: "https://www.instagram.com/rosers_kitchen/" },
  {
    name: "Facebook",
    href: "https://www.facebook.com/pages/Rosers%20Salonger/184958138186145/",
  },
  { name: "LinkedIn", href: "https://se.linkedin.com/company/rosers" },
] as const;

export type SocialName = (typeof socials)[number]["name"];
