import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://redpandaguide.com";

  const routes = [
    "",
    "/learn-chinese/",
    "/learn-chinese/online-vs-in-person/",
    "/learn-chinese/hours-per-week/",
    "/learn-chinese/how-long-to-get-conversational/",
    "/learn-chinese/hsk-guide/",
    "/learn-chinese/hsk-guide/what-is-hsk/",
    "/learn-chinese/hsk-guide/hsk-levels-explained/",
    "/learn-chinese/hsk-guide/hsk-and-visas/",
    "/learn-chinese/hsk-guide/how-to-prepare/",
    "/learn-chinese/hsk-guide/career-opportunities/",
    "/study-in-china/",
    "/study-in-china/online-vs-in-china/",
    "/study-in-china/immersion-advantage/",
    "/study-in-china/budget-guide/",
    "/study-in-china/tuition-costs/",
    "/study-in-china/how-to-find-a-school/",
    "/cities/",
    "/cities/guangzhou/",
    "/cities/foshan/",
    "/cities/shenzhen/",
    "/cities/zhuhai/",
    "/cities/chengdu/",
    "/cities/kunming/",
    "/cities/shanghai/",
    "/cities/beijing/",
    "/visa-guide/",
    "/visa-guide/x1-vs-x2/",
    "/visa-guide/x2-visa/",
    "/visa-guide/x2-visa/requirements/",
    "/visa-guide/x2-visa/application-process/",
    "/visa-guide/x2-visa/documents/",
    "/visa-guide/x2-visa/timeline/",
    "/visa-guide/x2-visa/fees/",
    "/visa-guide/x1-visa/",
    "/visa-guide/x1-visa/requirements/",
    "/visa-guide/x1-visa/application-process/",
    "/visa-guide/x1-visa/documents/",
    "/visa-guide/x1-visa/timeline/",
    "/visa-guide/rejection/",
    "/visa-guide/cover-letter/",
    "/blog/",
    "/blog/guangzhou-vs-chengdu/",
    "/blog/what-i-wish-i-knew-x2-visa/",
    "/blog/hsk-4-eight-months/",
    "/blog/cost-of-living-foshan/",
    "/faq/",
    "/get-matched/",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
