export type Route = {
  href: string;
  label: string;
  summary: string;
};

export const routes: Route[] = [
  {
    href: "/products",
    label: "Products",
    summary: "Digital products owned and operated by Open, with clear guides.",
  },
  {
    href: "/subsidiaries",
    label: "Subsidiaries",
    summary: "One company with different subsidiaries and clear ownership.",
  },
  {
    href: "/company",
    label: "Company",
    summary: "About Open and how we work.",
  },
  {
    href: "/contact",
    label: "Contact",
    summary: "Ask a question or describe what you need.",
  },
];

export const navigation = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/subsidiaries", label: "Subsidiaries" },
  { href: "/company", label: "Company" },
  { href: "/contact", label: "Contact" },
];
