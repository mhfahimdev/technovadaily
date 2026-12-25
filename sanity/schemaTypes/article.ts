import {defineField, defineType} from "sanity";
import {bodyField, correctionsField, slugField, statusField} from "./objects";

export const article = defineType({
  name: "article",
  title: "Article",
  type: "document",
  groups: [
    {name: "content", title: "Content", default: true},
    {name: "publishing", title: "Publishing"},
    {name: "seo", title: "SEO"},
  ],
  fields: [
    defineField({name: "title", title: "Title", type: "string", group: "content", validation: (rule) => rule.required().max(140)}),
    {...slugField(), group: "content"},
    defineField({name: "excerpt", title: "Excerpt", type: "text", rows: 3, group: "content", validation: (rule) => rule.required().max(320)}),
    defineField({name: "mainImage", title: "Main image", type: "imageWithAlt", group: "content"}),
    defineField({name: "thumbnail", type: "imageWithAlt", group: "content"}),
    defineField({
      name: "sources", type: "array", group: "content",
      of: [{type: "object", name: "source", fields: [
        defineField({name:"title", type:"string", validation: rule => rule.required()}),
        defineField({name:"publisher", type:"string", validation: rule => rule.required()}),
        defineField({name:"url", type:"url", validation: rule => rule.required().uri({scheme:["https","http"]})}),
        defineField({name:"publicationDate", type:"date"}),
        defineField({name:"accessDate", type:"date", validation: rule => rule.required()}),
      ]}],
    }),
    {...bodyField, group: "content"},
    defineField({name: "author", title: "Author", type: "reference", to: [{type: "author"}], group: "content", validation: (rule) => rule.required()}),
    defineField({name: "category", title: "Category", type: "reference", to: [{type: "category"}], group: "content", validation: (rule) => rule.required()}),
    defineField({name: "tags", title: "Tags", type: "array", of: [{type: "reference", to: [{type: "tag"}]}], group: "content"}),
    defineField({name: "seo", title: "SEO", type: "seo", group: "seo"}),
    defineField({name: "publishedAt", validation: (rule) => rule.required(), title: "Published at", type: "datetime", group: "publishing", initialValue: () => new Date().toISOString()}),
    defineField({name: "updatedAt", title: "Editorial updated at", type: "datetime", group: "publishing", description: "Set only for a meaningful editorial update; shown as the updated date."}),
    {...correctionsField, group: "publishing"},
    defineField({name: "featured", title: "Featured", type: "boolean", group: "publishing", initialValue: false}),
    defineField({name: "readingTime", title: "Reading time (minutes)", type: "number", group: "publishing", validation: (rule) => rule.min(1).integer()}),
    {...statusField, group: "publishing"},
  ],
  orderings: [
    {title: "Published, newest first", name: "publishedDesc", by: [{field: "publishedAt", direction: "desc"}]},
    {title: "Title A–Z", name: "titleAsc", by: [{field: "title", direction: "asc"}]},
  ],
  preview: {
    select: {title: "title", subtitle: "category.title", media: "mainImage", status: "status"},
    prepare: ({title, subtitle, media, status}) => ({title, subtitle: [subtitle, status].filter(Boolean).join(" · "), media}),
  },
});
