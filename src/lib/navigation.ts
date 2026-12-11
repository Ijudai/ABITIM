export type NavigationItem = {
  label: string;
  href: string;
};

// Full page list shared by the footer and sitemap. The primary navigation
// (desktop and mobile) omits Contact because Enquire already opens `/contact`.
export const navigationItems: readonly NavigationItem[] = [
  { label: "Home", href: "/" },
  { label: "Collections", href: "/furniture" },
  { label: "Inspiration", href: "/inspiration" },
  { label: "Custom Furniture", href: "/custom-furniture" },
  { label: "Our Craft", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const primaryNavigationItems: readonly NavigationItem[] =
  navigationItems.filter(({ href }) => href !== "/contact");
