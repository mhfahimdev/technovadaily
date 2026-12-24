import {types} from "../../lib/tool-options";
import {defineField, defineType} from "sanity";
import {bodyField, slugField, statusField} from "./objects";

export const aiTool = defineType({
  name: "aiTool",
  title: "AI Tool",
  type: "document",
  fields: [
    defineField({name: "title", title: "Name", type: "string", validation: (rule) => rule.required()}),
    slugField(),
    defineField({name: "excerpt", title: "Short description", type: "text", rows: 3, validation: (rule) => rule.required().max(320)}),
    defineField({name: "logo", title: "Logo", type: "imageWithAlt"}),
    defineField({name: "website", title: "Website", type: "url", validation: (rule) => rule.uri({scheme: ["http", "https"]})}),
    defineField({
      name: "pricing",
      title: "Pricing",
      type: "string",
      options: {
        list: [
          {title: "Free", value: "free"},
          {title: "Freemium", value: "freemium"},
          {title: "Paid", value: "paid"},
          {title: "Custom pricing", value:"custom"},
          {title: "Free trial", value: "trial"},
        ],
      },
    }),
    defineField({name:"toolCategory", type:"string", options:{list:types}}),
    defineField({name:"platforms", type:"array", of:[{type:"string"}]}),
    defineField({name:"pros", type:"array", of:[{type:"string"}]}),
    defineField({name:"cons", type:"array", of:[{type:"string"}]}),
    defineField({name:"verified", title:"Last verified", type:"date"}),
    defineField({name:"disclosure", title:"Affiliate disclosure", type:"text"}),
    defineField({name: "features", title: "Features", type: "array", of: [{type: "string"}]}),
    defineField({name: "useCases", title: "Use cases", type: "array", of: [{type: "string"}]}),
    {...bodyField, title: "Details"},
    defineField({name: "category", title: "Category", type: "reference", to: [{type: "category"}]}),
    defineField({name: "tags", title: "Tags", type: "array", of: [{type: "reference", to: [{type: "tag"}]}]}),
    defineField({name: "seo", title: "SEO", type: "seo"}),
    defineField({name: "publishedAt", title: "Published at", type: "datetime", initialValue: () => new Date().toISOString()}),
    defineField({name: "updatedAt", title: "Updated at", type: "datetime"}),
    defineField({name: "featured", title: "Featured", type: "boolean", initialValue: false}),
    statusField,
  ],
  preview: {select: {title: "title", subtitle: "pricing", media: "logo"}},
});
