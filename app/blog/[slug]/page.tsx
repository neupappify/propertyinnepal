import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { fetchBlogBySlug } from "@/lib/blog-api";

type BlogDetailsPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateMetadata({
  params,
}: BlogDetailsPageProps): Promise<Metadata> {
  const { slug } = await params;
  const blog = await fetchBlogBySlug(slug);

  if (!blog) {
    return {
      title: "Blog Not Found",
    };
  }

  return {
    title: blog.title,
    description: `By ${blog.author?.name ?? "Property in Nepal"} • ${blog.created_at}`,
  };
}

export default async function BlogDetailsPage({ params }: BlogDetailsPageProps) {
  const { slug } = await params;
  const blog = await fetchBlogBySlug(slug);

  if (!blog) {
    notFound();
  }

  return (
    <>
      <section className="section-tone-white mx-auto max-w-[1440px] px-6 pb-8 pt-10 lg:px-8 lg:pt-14">
        <article className="mx-auto max-w-5xl">
          <Link href="/blogs" className="inline-flex items-center gap-2 text-sm font-semibold text-brand-deep transition hover:text-brand">
            <span aria-hidden="true">←</span> All articles
          </Link>
          <h1 className="mt-3 max-w-4xl text-4xl font-semibold leading-[1.08] tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
            {blog.title}
          </h1>
          <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-slate-500">
            <p className="font-medium text-slate-700">{blog.author?.name ?? "Property in Nepal"}</p>
            <span aria-hidden="true" className="text-slate-300">/</span>
            <p>{blog.created_at_human ?? blog.created_at}</p>
            <span aria-hidden="true" className="text-slate-300">/</span>
            <p>{blog.views} views</p>
          </div>
          <div className="mt-8 overflow-hidden rounded-2xl bg-slate-100 sm:mt-10">
            <img
              src={blog.banner}
              alt={blog.title}
              width={1400}
              height={860}
              loading="eager"
              decoding="async"
              className="max-h-[38rem] w-full object-cover"
            />
          </div>
        </article>
      </section>

      <section className="section-tone-white mx-auto max-w-4xl px-6 pb-16 pt-2 lg:px-8 lg:pb-24">
        <article className="mx-auto">
          {blog.body ? (
            <div
              className="blog-content max-w-none text-[1.0625rem] leading-8 text-slate-700 sm:text-lg sm:leading-9"
              dangerouslySetInnerHTML={{ __html: blog.body }}
            />
          ) : (
            <p className="text-base leading-8 text-slate-700 sm:text-lg">
              Full article content is not available in this feed right now.
            </p>
          )}

          <div className="mt-14 border-t border-slate-200 pt-6">
            <Link
              href="/blogs"
              className="inline-flex items-center gap-2 text-sm font-semibold text-brand-deep transition hover:text-brand"
            >
              <span aria-hidden="true">←</span> Back to all articles
            </Link>
          </div>
        </article>
      </section>
    </>
  );
}
