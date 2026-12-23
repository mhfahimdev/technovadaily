import {defineField, defineType} from "sanity";
import {slugField} from "./objects";

export const category = defineType({
  name: "category",
  title: "Category",
  type: "document",
  fields: [
    defineField({name: "title", title: "Title", type: "string", validation: (rule) => rule.required()}),
    slugField(),
    defineField({name: "description", title: "Description", type: "text", rows: 3}),
    defineField({name: "order", title: "Display order", type: "number", validation: (rule) => rule.integer().min(0)}),
    defineField({name: "seo", title: "SEO", type: "seo"}),
  ],
  orderings: [{title: "Display order", name: "displayOrder", by: [{field: "order", direction: "asc"}]}],
  preview: {select: {title: "title", subtitle: "slug.current"}},
});
