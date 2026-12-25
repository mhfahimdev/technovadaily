import {defineField, defineType} from "sanity";
import {bodyField, correctionsField, slugField, statusField} from "./objects";

export const review = defineType({
  name: "review",
  title: "Review",
  type: "document",
  fields: [
    defineField({name: "title", title: "Title", type: "string", validation: (rule) => rule.required().max(140)}),
    slugField(),
    defineField({name: "productName", title: "Product or service", type: "string", validation: (rule) => rule.required()}),
    defineField({name: "excerpt", title: "Excerpt", type: "text", rows: 3, validation: (rule) => rule.required().max(320)}),
    defineField({name: "mainImage", title: "Main image", type: "imageWithAlt"}),
    defineField({name: "author", title: "Author", type: "reference", to: [{type: "author"}], validation: (rule) => rule.required()}),
    defineField({name: "category", title: "Category", type: "reference", to: [{type: "category"}]}),
    defineField({name: "tags", title: "Tags", type: "array", of: [{type: "reference", to: [{type: "tag"}]}]}),
    defineField({name: "methodology", title: "How we reviewed it", type: "text", rows: 3}),
    defineField({name: "pros", title: "Pros", type: "array", of: [{type: "string"}]}),
    defineField({name: "cons", title: "Cons", type: "array", of: [{type: "string"}]}),
    defineField({name: "verdict", title: "Verdict", type: "text", rows: 3}),
    defineField({name: "rating", title: "Rating (only if tested)", type: "number", validation: (rule) => rule.min(0).max(5)}),
    bodyField,
    defineField({name: "seo", title: "SEO", type: "seo"}),
    defineField({name: "publishedAt", title: "Published at", type: "datetime", initialValue: () => new Date().toISOString()}),
    defineField({name: "updatedAt", title: "Editorial updated at", type: "datetime", description: "Set only for a meaningful editorial update; shown as the updated date."}),
    correctionsField,
    defineField({name: "featured", title: "Featured", type: "boolean", initialValue: false}),
    defineField({name: "readingTime", title: "Reading time (minutes)", type: "number", validation: (rule) => rule.min(1).integer()}),
    statusField,
  ],
  preview: {select: {title: "title", subtitle: "productName", media: "mainImage"}},
});
