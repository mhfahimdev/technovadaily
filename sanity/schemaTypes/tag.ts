import {defineField, defineType} from "sanity";
import {slugField} from "./objects";

export const tag = defineType({
  name: "tag",
  title: "Tag",
  type: "document",
  fields: [
    defineField({name: "title", title: "Title", type: "string", validation: (rule) => rule.required()}),
    slugField(),
    defineField({name: "description", title: "Description", type: "text", rows: 2}),
  ],
  preview: {select: {title: "title", subtitle: "slug.current"}},
});
