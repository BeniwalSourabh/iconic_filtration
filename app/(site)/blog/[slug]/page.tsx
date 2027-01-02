export { default, generateStaticParams } from "@/app/v2/blog/[slug]/page";
import { blogPosts } from "@/data/site-content";
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params,p=blogPosts.find(x=>x.slug===slug);
 return p?{title:p.title,description:p.excerpt,alternates:{canonical:"/blog/"+slug}}:{}
}
