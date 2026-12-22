const siteUrl = "https://www.enrilotechnologies.com";

export default function sitemap() {
  const routes = ["", "/about-us", "/what-we-do", "/how-we-work", "/product", "/contact-us", "/privacy", "/terms-of-service"];

  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: ["/privacy", "/terms-of-service"].includes(route) ? "yearly" : "monthly",
    priority: route === "" ? 1 : ["/privacy", "/terms-of-service"].includes(route) ? 0.3 : 0.8,
  }));
}
