function required(name: string, value: string | undefined) {
  if (!value) throw new Error(`${name} is missing. Copy .env.example to .env.local and set it.`);
  return value;
}

export const projectId = required(
  "SANITY_STUDIO_PROJECT_ID",
  process.env.SANITY_STUDIO_PROJECT_ID || process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
);

export const dataset = required(
  "SANITY_STUDIO_DATASET",
  process.env.SANITY_STUDIO_DATASET || process.env.NEXT_PUBLIC_SANITY_DATASET,
);
