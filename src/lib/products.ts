export type ProductLink = {
  label: string;
  href: string;
};

export type Product = {
  slug: string;
  sequence: string;
  name: string;
  discipline: string;
  sector: string;
  summary: string;
  platform: string;
  status: "Published" | "In preparation";
  links: ProductLink[];
  highlights: string[];
  placeholder?: boolean;
};

export const products: Product[] = [
  {
    slug: "budgtr",
    sequence: "01",
    name: "Budgtr",
    discipline: "Product",
    sector: "Personal finance",
    summary:
      "A simple budgeting app for tracking income, planning monthly budgets, and building savings goals.",
    platform: "Android",
    status: "Published",
    links: [
      { label: "Visit Budgtr", href: "https://budgtr.openinc.site/" },
      {
        label: "More details and download",
        href: "https://budgtr.openinc.site/",
      },
    ],
    highlights: [
      "Track income",
      "Plan monthly budgets",
      "Build savings goals",
    ],
  },
  {
    slug: "upcoming-product-02",
    sequence: "02",
    name: "[Second product to be supplied]",
    discipline: "Product",
    sector: "[Sector to be supplied]",
    summary: "[Description to be supplied]",
    platform: "[Platform to be supplied]",
    status: "In preparation",
    links: [],
    highlights: [],
    placeholder: true,
  },
  {
    slug: "upcoming-product-03",
    sequence: "03",
    name: "[Third product to be supplied]",
    discipline: "Product",
    sector: "[Sector to be supplied]",
    summary: "[Description to be supplied]",
    platform: "[Platform to be supplied]",
    status: "In preparation",
    links: [],
    highlights: [],
    placeholder: true,
  },
];

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}
