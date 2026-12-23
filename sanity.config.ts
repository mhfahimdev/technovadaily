import {visionTool} from "@sanity/vision";
import {defineConfig} from "sanity";
import {structureTool} from "sanity/structure";
import {dataset, projectId} from "./sanity/env";
import {schemaTypes} from "./sanity/schemaTypes";
import {structure} from "./sanity/structure";

export default defineConfig({
  name: "default",
  title: "TechNovaDaily",
  projectId,
  dataset,
  plugins: [structureTool({structure}), visionTool()],
  schema: {types: schemaTypes},
});
