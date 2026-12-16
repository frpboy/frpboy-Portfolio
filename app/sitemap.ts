import type { MetadataRoute } from "next";
import { projects } from "@/lib/data/projects";
import { games } from "@/lib/data/games";
import { samsungRoutines } from "@/lib/data/samsung-routines";
import { getAllVideos, videoSlug } from "@/lib/data/youtube";
import { allPosts } from "@/lib/blog";

const siteUrl = "https://frpboy.in";

// Video and post lists come from live sources, so rebuild the sitemap hourly
// instead of freezing it at build time. A stale sitemap is how dead video
// URLs got listed while live ones were missing.
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await allPosts();
  let videos: Awaited<ReturnType<typeof getAllVideos>> = [];
  try {
    videos = await getAllVideos();
  } catch {
    videos = [];
  }
  return [
    { url: siteUrl + "/", changeFrequency: "weekly", priority: 1 },
    { url: siteUrl + "/about", changeFrequency: "monthly", priority: 0.9 },
    { url: siteUrl + "/resume", changeFrequency: "monthly", priority: 0.7 },
    { url: siteUrl + "/projects", changeFrequency: "weekly", priority: 0.9 },
    { url: siteUrl + "/games", changeFrequency: "weekly", priority: 0.9 },
    { url: siteUrl + "/videos", changeFrequency: "daily", priority: 0.9 },
    { url: siteUrl + "/samsung-routines", changeFrequency: "weekly", priority: 0.9 },
    { url: siteUrl + "/samsung-routines/routines-plus", changeFrequency: "monthly", priority: 0.6 },
    { url: siteUrl + "/open-source", changeFrequency: "monthly", priority: 0.7 },
    { url: siteUrl + "/blog", changeFrequency: "monthly", priority: 0.8 },
    { url: siteUrl + "/book", changeFrequency: "monthly", priority: 0.7 },
    { url: siteUrl + "/privacy", changeFrequency: "yearly", priority: 0.3 },
    { url: siteUrl + "/terms", changeFrequency: "yearly", priority: 0.3 },
    ...projects.map((project) => ({
      url: siteUrl + "/projects/" + project.id,
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
    ...games.map((game) => ({
      url: siteUrl + "/games/" + game.id,
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
    ...samsungRoutines.map((routine) => ({
      url: siteUrl + "/samsung-routines/" + routine.id,
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
    ...videos.map((video) => ({
      url: siteUrl + "/videos/" + videoSlug(video),
      lastModified: video.updatedAt ? new Date(video.updatedAt) : undefined,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...posts.map((article) => ({
      url: siteUrl + "/blog/" + article.slug,
      changeFrequency: "monthly" as const,
      priority: 0.65,
    })),
  ];
}
