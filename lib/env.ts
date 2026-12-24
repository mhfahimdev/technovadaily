const fallbackSiteUrl = "https://technovadaily.example.com";

function clean(value: string | undefined) {
  return value?.trim() || undefined;
}

export function getSiteUrl(value = process.env.NEXT_PUBLIC_SITE_URL) {
  const candidate = clean(value);
  if (!candidate) return fallbackSiteUrl;
  try {
    const url = new URL(candidate);
    if (url.username || url.password || (url.protocol !== "https:" && url.protocol !== "http:")) return fallbackSiteUrl;
    return url.origin;
  } catch {
    return fallbackSiteUrl;
  }
}

export function getSanityConfig(
  projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset = process.env.NEXT_PUBLIC_SANITY_DATASET,
) {
  const cleanProjectId = clean(projectId);
  const cleanDataset = clean(dataset);
  if (!cleanProjectId || !/^[a-z0-9]+$/.test(cleanProjectId)) {
    throw new Error("NEXT_PUBLIC_SANITY_PROJECT_ID is missing or invalid.");
  }
  if (!cleanDataset || !/^[a-z0-9][a-z0-9_-]*$/.test(cleanDataset)) {
    throw new Error("NEXT_PUBLIC_SANITY_DATASET is missing or invalid.");
  }
  return { projectId: cleanProjectId, dataset: cleanDataset };
}
