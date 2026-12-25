import {defineField, defineType} from "sanity";

export const seo = defineType({
  name: "seo",
  title: "SEO",
  type: "object",
  fields: [
    defineField({
      name: "title",
      title: "SEO title",
      type: "string",
      validation: (rule) => rule.max(70),
    }),
    defineField({
      name: "description",
      title: "SEO description",
      type: "text",
      rows: 3,
      validation: (rule) => rule.max(180),
    }),
  ],
});

export const imageWithAlt = defineType({
  name: "imageWithAlt",
  title: "Image with alt text",
  type: "image",
  options: {hotspot: true},
  fields: [
    defineField({
      name: "alt",
      title: "Alt text",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({name: "credit", type: "string"}),
    defineField({name: "sourceUrl", type: "url", validation: rule => rule.uri({scheme:["https","http"]})}),
    defineField({name: "caption", title: "Caption", type: "string"}),
  ],
});

export const slugField = (source = "title") =>
  defineField({
    name: "slug",
    title: "Slug",
    type: "slug",
    options: {source, maxLength: 96},
    validation: (rule) => rule.required().custom(async (value, context) => {
      if (!value?.current) return true;
      if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value.current)) return "Use lowercase letters, numbers and single hyphens only.";
      const id = (context.document?._id ?? "").replace(/^drafts\./, "");
      const duplicates = await context.getClient({apiVersion: "2024-01-01"}).fetch<number>(
        "count(*[_type == $type && slug.current == $slug && !(_id in [$id, $draft])])",
        {type: context.document?._type, slug: value.current, id, draft: `drafts.${id}`},
      );
      return duplicates === 0 || "This slug is already used by another document of the same type.";
    }),
  });

export const correctionsField = defineField({
  name: "corrections",
  title: "Corrections",
  type: "array",
  description: "Editorial corrections shown on the page. Add an entry when a fact changes; this is separate from the updated date.",
  of: [{
    type: "object",
    name: "correction",
    fields: [
      defineField({name: "date", title: "Date", type: "date", validation: (rule) => rule.required()}),
      defineField({name: "note", title: "Correction note", type: "text", rows: 2, validation: (rule) => rule.required().max(500)}),
    ],
    preview: {select: {title: "note", subtitle: "date"}},
  }],
});

export const statusField = defineField({
  name: "status",
  title: "Status",
  type: "string",
  options: {
    list: [
      {title: "Draft", value: "draft"},
      {title: "In review", value: "review"},
      {title: "Published", value: "published"},
      {title: "Archived", value: "archived"},
    ],
    layout: "radio",
  },
  initialValue: "draft",
  validation: (rule) => rule.required(),
});

export const bodyField = defineField({
  name: "body",
  title: "Body",
  type: "array",
  of: [
    {
      type: "block",
      styles: [
        {title: "Normal", value: "normal"},
        {title: "Heading 2", value: "h2"},
        {title: "Heading 3", value: "h3"},
        {title: "Quote", value: "blockquote"},
      ],
      lists: [
        {title: "Bulleted", value: "bullet"},
        {title: "Numbered", value: "number"},
      ],
      marks: {
        decorators: [
          {title: "Bold", value: "strong"},
          {title: "Italic", value: "em"},
        ],
        annotations: [
          {
            name: "link",
            type: "object",
            title: "Link",
            fields: [
              defineField({
                name: "href",
                title: "URL",
                type: "url",
                validation: (rule) => rule.custom((value) => !value || /^(https?:\/\/|mailto:|\/(?!\/))/.test(value) || "Use an https, mailto or site-relative link."),
              }),
            ],
          },
        ],
      },
    },
    {type: "imageWithAlt"},
  ],
});
