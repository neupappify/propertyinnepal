import type { Metadata } from "next";
import Link from "next/link";
import { fetchBlogs } from "@/lib/blog-api";

export const metadata: Metadata = {
  title: "Blogs",
  description: "Latest real estate insights and market updates from Property in Nepal.",
};

type BlogsPageProps = {
  searchParams?: Promise<{
    page?: string;
  }>;
};

export default async function BlogsPage({ searchParams }: BlogsPageProps) {
  const resolvedSearchParams = (await searchParams) ?? {};
  const currentPage = Math.max(1, Number(resolvedSearchParams.page ?? "1") || 1);
  const payload = await fetchBlogs(currentPage);
  const blogs = payload.data ?? [];
  const meta = payload.meta;
  const hasPrev = (meta?.current_page ?? currentPage) > 1;
  const hasNext = (meta?.current_page ?? currentPage) < (meta?.last_page ?? currentPage);

  return (
    <>
      <section className="mx-auto w-full max-w-[1440px] px-6 pb-8 pt-10 sm:px-8 lg:px-10 lg:pt-14">
        <div className="border-b border-slate-200 pb-8 sm:pb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand-deep/75">
            Blogs
          </p>
          <h1 className="mt-3 max-w-4xl text-4xl font-semibold leading-tight tracking-tight text-slate-950 sm:text-5xl">
            Market insights, property guidance, and real estate trends
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600 sm:text-lg">
            Live blog feed powered by Property in Nepal&apos;s content API.
          </p>
        </div>
      </section>

        <section className="mx-auto w-full max-w-[1440px] px-6 pb-12 sm:px-8 lg:px-10 lg:pb-16">
        {blogs.length === 0 ? (
          <div className="py-20 text-center text-slate-600">
            No blog posts found.
          </div>
        ) : (
          <div className="grid gap-x-7 gap-y-10 md:grid-cols-2 xl:grid-cols-3">
            {blogs.map((blog) => (
              <article
                key={blog.id}
                className="group"
              >
                <div className="overflow-hidden rounded-2xl bg-slate-100">
                  <img
                    src={blog.banner}
                    alt={blog.title}
                    width={1200}
                    height={720}
                    loading="lazy"
                    decoding="async"
                    className="h-56 w-full object-cover transition duration-500 group-hover:scale-[1.02]"
                  />
                </div>

                <h2 className="mt-4 line-clamp-3 text-xl font-semibold tracking-tight text-slate-950">
                  {blog.title}
                </h2>

                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-500">
                  <p>By {blog.author?.name ?? "Property in Nepal"}</p>
                  <p>{blog.created_at_human ?? blog.created_at}</p>
                  <p>{blog.views} views</p>
                </div>

                <Link
                  href={`/blog/${blog.slug}`}
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-deep transition hover:text-brand"
                >
                  Read article
                </Link>
              </article>
            ))}
          </div>
        )}

        {meta ? (
          <div className="mt-10 flex items-center justify-between gap-4 border-t border-slate-200 pt-5">
            <p className="text-sm text-slate-600">
              Page {meta.current_page} of {meta.last_page} • {meta.total} posts
            </p>
            <div className="flex gap-2">
              <Link
                href={hasPrev ? `/blogs?page=${meta.current_page - 1}` : "#"}
                aria-disabled={!hasPrev}
                className={`rounded-md px-3 py-1.5 text-sm font-semibold transition ${
                  hasPrev
                    ? "text-slate-700 hover:text-brand-deep"
                    : "cursor-not-allowed text-slate-300"
                }`}
              >
                Previous
              </Link>
              <Link
                href={hasNext ? `/blogs?page=${meta.current_page + 1}` : "#"}
                aria-disabled={!hasNext}
                className={`rounded-md px-3 py-1.5 text-sm font-semibold transition ${
                  hasNext
                    ? "bg-brand-deep text-white hover:bg-brand"
                    : "cursor-not-allowed bg-slate-100 text-slate-400"
                }`}
              >
                Next
              </Link>
            </div>
          </div>
        ) : null}
      </section>
    </>
  );
}
