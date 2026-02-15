/**
 * Navigation structure (header & footer)
 */

export const mainNav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "Digital Financial Inclusion", href: "/services/financial-inclusion" },
      { label: "Agro-Input & E-Commerce", href: "/services/agro-input" },
      { label: "Farmer Advisory Services", href: "/services/farmer-advisory" },
      { label: "Knowledge Platforms", href: "/services/knowledge-platforms" },
      { label: "Impact Analytics", href: "/services/impact-analytics" },
    ],
  },
  {
    label: "Solutions",
    href: "/solutions",
    children: [
      { label: "For Farmers", href: "/solutions/farmers" },
      { label: "For Cooperatives", href: "/solutions/cooperatives" },
      { label: "For Youth & Entrepreneurs", href: "/solutions/youth" },
      { label: "For Financial Institutions", href: "/solutions/financial-institutions" },
    ],
  },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
] as const;

export const footerNav = {
  explore: [
    { label: "Our Services", href: "/services" },
    { label: "Solutions For You", href: "/solutions" },
    { label: "Latest News", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ],
  information: [
    { label: "Contact Us", href: "/contact" },
    { label: "Privacy Policy", href: "/privacy" },
    { label: "About Us", href: "/about" },
  ],
} as const;
