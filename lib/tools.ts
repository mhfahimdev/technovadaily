import { query, imageFields, type ArticleImage, type ArticleBlock } from "./articles";
import type { pricing } from "./tool-options";

export type Tool = {
  title:string; slug:string; excerpt:string; website?:string; logo?:ArticleImage;
  pricing?:keyof typeof pricing; category?:string; featured?:boolean; platforms?:string[];
  features?:string[]; pros?:string[]; cons?:string[]; useCases?:string[];
  disclosure?:string; verified?:string; body?:ArticleBlock[];
  seo?:{title?:string;description?:string};
};

export function directory(slug?:string) {
  return query<Tool[]>(`*[_type=="aiTool" && status=="published" && defined(slug.current)
    && dateTime(publishedAt)<=dateTime(now()) ${slug ? "&& slug.current==$slug" : ""}]
    | order(publishedAt desc,_id asc){
      title,"slug":slug.current,excerpt,pricing,"category":coalesce(toolCategory,category->title),
      featured, platforms, logo{${imageFields}}
      ${slug ? `,website, features,pros,cons,useCases,disclosure,verified,seo,
        body[]{..., _type=="imageWithAlt"=>{${imageFields}}}` : ""}
    }`, slug ? {slug} : {});
}
