export const site = {
  name: "Tubig Surf Club",
  lang: "en-PH",
  dir: "ltr" as "ltr" | "rtl",
  locale: "en_PH",
  /** 1200x630 share image in /public */
  image: "/og.jpg",
};

export type PageMeta = {
  path: string;
  /** Unique topic, main keyword first. The site name is added in front, 30 to 60 characters together. */
  title: string;
  /** Unique, 110 to 160 characters */
  description: string;
  noindex?: boolean;
  /** Extra JSON-LD objects (FAQPage, Article, Service). Breadcrumbs are added automatically. */
  jsonLd?: object[];
};

/** One entry per real URL, detail pages included. The build pre-renders each one and lists it in the sitemap. */
const topics: PageMeta[] = [{ path: "/", title: "Surf lessons in Siargao", description: "x" }];

/** The browser tab always starts with the site name. */
const named = (page: PageMeta): PageMeta => ({ ...page, title: `${site.name} | ${page.title}` });

export const pages = topics.map(named);

export const notFound = named({
  path: "/404",
  title: "Page not found",
  description: "This page does not exist or has moved.",
  noindex: true,
});

export const metaFor = (pathname: string) => pages.find((p) => p.path === (pathname.replace(/\/+$/, "") || "/")) ?? notFound;
