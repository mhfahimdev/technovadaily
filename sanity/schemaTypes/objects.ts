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
    validation: (rule) => rule.required().custom((value) =>
      !value?.current || /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value.current) || "Use lowercase letters, numbers and single hyphens only."),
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
