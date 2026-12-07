import Image from "next/image";
import Link from "next/link";
import { LuArrowRight } from "react-icons/lu";
import type { BlogPost } from "@/lib/kondani-data";
import { PillButton } from "../ui/PillButton";

interface BlogSectionProps {
  id?: string;
  eyebrow?: string;
  title?: string;
  posts: BlogPost[];
  showViewAll?: boolean;
}

export function BlogSection({
  id = "blog",
  eyebrow = "Insights & News",
  title = "Latest perspectives across our group",
  posts,
  showViewAll = true,
}: BlogSectionProps) {
  return (
    <section
      id={id}
      className="border-t border-border-subtle bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-medium text-muted">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-purple-brand"
              />
              <span>{eyebrow}</span>
            </p>
            <h2 className="mt-3 text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
              {title}
            </h2>
          </div>

          {showViewAll && (
            <PillButton variant="outline" href="/blog">
              View All Articles →
            </PillButton>
          )}
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <article
              key={post.slug}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl bg-white shadow-sm transition-shadow duration-200 hover:shadow-md"
            >
              <div>
                <Link
                  href={`/blog/${post.slug}`}
                  className="relative block aspect-[16/10] w-full overflow-hidden bg-purple-tint"
                >
                  <Image
                    src={post.image}
                    alt={post.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </Link>

                <div className="p-6">
                  <div className="flex items-center justify-between gap-3 text-xs text-muted">
                    <span className="font-medium text-purple-brand">
                      {post.category}
                    </span>
                    <span>{post.readTime}</span>
                  </div>

                  <h3 className="mt-3 text-lg font-semibold leading-snug tracking-tight text-foreground">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="hover:text-purple-brand"
                    >
                      {post.title}
                    </Link>
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-border-subtle px-6 py-4 text-xs text-muted">
                <span>{post.date}</span>
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1.5 font-semibold text-purple-brand hover:underline"
                >
                  <span>Read Article</span>
                  <LuArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
