import {defineField, defineType} from "sanity";
import {slugField} from "./objects";

export const author = defineType({
  name: "author",
  title: "Author",
  type: "document",
  fields: [
    defineField({name: "name", title: "Name", type: "string", validation: (rule) => rule.required()}),
    slugField("name"),
    defineField({name: "role", title: "Role", type: "string"}),
    defineField({name: "image", title: "Photo", type: "imageWithAlt"}),
    defineField({name: "bio", title: "Bio", type: "text", rows: 4}),
    defineField({name: "email", title: "Email", type: "string", validation: (rule) => rule.email()}),
    defineField({
      name: "socialLinks",
      title: "Social links",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({name: "label", title: "Label", type: "string", validation: (rule) => rule.required()}),
            defineField({name: "url", title: "URL", type: "url", validation: (rule) => rule.required().uri({scheme: ["http", "https"]})}),
          ],
          preview: {select: {title: "label", subtitle: "url"}},
        },
      ],
    }),
    defineField({name: "seo", title: "SEO", type: "seo"}),
  ],
  preview: {select: {title: "name", subtitle: "role", media: "image"}},
});
