import type {StructureResolver} from "sanity/structure";

const types = [
  ["article", "Articles"],
  ["category", "Categories"],
  ["author", "Authors"],
  ["tag", "Tags"],
  ["aiTool", "AI Tools"],
  ["review", "Reviews"],
] as const;

export const structure: StructureResolver = (S) =>
  S.list()
    .title("TechNovaDaily")
    .items(types.map(([type, title]) => S.documentTypeListItem(type).title(title)));
