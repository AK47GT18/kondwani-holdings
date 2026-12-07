import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LuArrowLeft } from "react-icons/lu";
import { SubpageLayout } from "@/components/sections/SubpageLayout";
import { PillButton } from "@/components/ui/PillButton";
import { ShareButtons } from "@/components/ui/ShareButtons";
import { BLOG_POSTS } from "@/lib/kondani-data";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) {
    return { title: "Article Not Found | Kondani Holdings Group" };
  }
  return {
    title: `${post.title} | Kondani Holdings Group`,
    description: post.excerpt,
  };
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  const related = BLOG_POSTS.filter((p) => p.slug !== post.slug);

  return (
    <SubpageLayout
      heroTitle={post.title}
      heroDescription={`${post.category} · ${post.date} · ${post.readTime}`}
      heroImageSrc={post.image}
      heroImageAlt={post.imageAlt}
    >
      <div className="mx-auto max-w-[1400px] px-5 py-14 sm:px-8 sm:py-20 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_280px] lg:gap-12">
          {/* Article Body */}
          <article className="max-w-3xl">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-xs font-medium text-purple-brand hover:underline"
            >
              <LuArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to all articles</span>
            </Link>

            <p className="mt-4 text-xs font-medium text-muted">
              By {post.author} — {post.authorRole}
            </p>

            <div className="relative mt-6 aspect-[16/9] w-full overflow-hidden rounded-2xl shadow-sm">
              <Image
                src={post.image}
                alt={post.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 768px"
                className="object-cover"
              />
            </div>

            <div className="mt-10 space-y-5 text-base leading-relaxed">
              {post.content.map((paragraph, index) => (
                <p key={index} className="text-muted">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Bottom Share Bar */}
            <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-border-subtle pt-8">
              <p className="text-sm font-semibold text-foreground">
                Share this article
              </p>
              <ShareButtons slug={post.slug} title={post.title} />
            </div>
          </article>

          {/* Single Unified Far-Right Sidebar */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <div>
                <h2 className="text-xs font-semibold uppercase tracking-wider text-purple-brand">
                  Share to Socials
                </h2>
                <p className="mt-1.5 text-xs text-muted">
                  Share this perspective with your network.
                </p>
                <div className="mt-4">
                  <ShareButtons slug={post.slug} title={post.title} />
                </div>
              </div>

              <div className="mt-7 border-t border-border-subtle pt-6">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-purple-brand">
                  More Insights
                </h2>
                <ul className="mt-3 space-y-3.5">
                  {related.map((item) => (
                    <li key={item.slug}>
                      <Link href={`/blog/${item.slug}`} className="group block">
                        <p className="text-[11px] font-medium text-purple-brand">
                          {item.category}
                        </p>
                        <p className="mt-0.5 text-xs font-semibold leading-snug text-foreground group-hover:text-purple-brand">
                          {item.title}
                        </p>
                        <p className="mt-0.5 text-[11px] text-muted">
                          {item.date}
                        </p>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 border-t border-border-subtle pt-6">
                <p className="text-xs font-semibold text-foreground">
                  Work With {post.authorRole}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  Reach out to our Lilongwe headquarters for project enquiries.
                </p>
                <div className="mt-4">
                  <PillButton
                    variant="primary"
                    href="/contact"
                    className="w-full"
                  >
                    Contact Us
                  </PillButton>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </SubpageLayout>
  );
}
