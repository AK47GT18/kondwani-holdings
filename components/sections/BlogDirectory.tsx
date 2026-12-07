"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { LuArrowRight, LuSearch } from "react-icons/lu";
import type { BlogPost } from "@/lib/kondani-data";
import { PillButton } from "../ui/PillButton";

interface BlogDirectoryProps {
  posts: BlogPost[];
}

export function BlogDirectory({ posts }: BlogDirectoryProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [query, setQuery] = useState("");

  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    for (const post of posts) {
      counts.set(post.category, (counts.get(post.category) ?? 0) + 1);
    }
    return [
      { name: "All", count: posts.length },
      ...Array.from(counts.entries()).map(([name, count]) => ({ name, count })),
    ];
  }, [posts]);

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const matchesCat =
        selectedCategory === "All" || post.category === selectedCategory;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [posts, selectedCategory, query]);

  return (
    <section className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_280px] lg:gap-12">
        {/* Main Articles Area — Borderless Cards with Plenty of Space */}
        <div>
          {filteredPosts.length === 0 ? (
            <div className="rounded-2xl bg-white p-10 text-center shadow-sm">
              <p className="text-sm font-medium text-foreground">
                No articles match your current filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("All");
                  setQuery("");
                }}
                className="mt-3 cursor-pointer text-xs font-semibold text-purple-brand hover:underline"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
              {filteredPosts.map((post) => (
                <article
                  key={post.slug}
                  className="group flex flex-col justify-between overflow-hidden rounded-2xl bg-white shadow-sm transition-shadow duration-200 hover:shadow-md"
                >
                  <div>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="relative block aspect-[16/10] w-full overflow-hidden"
                    >
                      <Image
                        src={post.image}
                        alt={post.imageAlt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 40vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </Link>

                    <div className="p-6">
                      <div className="flex items-center justify-between gap-3 text-xs text-muted">
                        <span className="font-semibold text-purple-brand">
                          {post.category}
                        </span>
                        <span>{post.readTime}</span>
                      </div>

                      <h2 className="mt-3 text-lg font-semibold leading-snug tracking-tight text-foreground">
                        <Link
                          href={`/blog/${post.slug}`}
                          className="hover:text-purple-brand"
                        >
                          {post.title}
                        </Link>
                      </h2>

                      <p className="mt-2.5 text-sm leading-relaxed text-muted">
                        {post.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between px-6 pb-6 pt-2 text-xs text-muted">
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
          )}
        </div>

        {/* Single Unified Far-Right Sidebar */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            {/* Search */}
            <div>
              <label
                htmlFor="blog-search"
                className="text-xs font-semibold uppercase tracking-wider text-purple-brand"
              >
                Search
              </label>
              <div className="relative mt-2.5">
                <LuSearch
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                  aria-hidden="true"
                />
                <input
                  id="blog-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search insights..."
                  className="w-full rounded-xl border border-border-subtle bg-white py-2.5 pl-10 pr-4 text-sm text-foreground placeholder:text-muted/60 focus:border-purple-brand focus:outline-none"
                />
              </div>
            </div>

            {/* Categories */}
            <div className="mt-7 border-t border-border-subtle pt-6">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-purple-brand">
                Categories
              </h2>
              <ul className="mt-3 space-y-1">
                {categories.map((cat) => {
                  const active = selectedCategory === cat.name;
                  return (
                    <li key={cat.name}>
                      <button
                        type="button"
                        onClick={() => setSelectedCategory(cat.name)}
                        className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-xs font-medium transition-colors ${
                          active
                            ? "bg-purple-brand text-white"
                            : "text-foreground hover:bg-purple-tint/50"
                        }`}
                      >
                        <span>{cat.name}</span>
                        <span
                          className={active ? "text-[#dfd7ec]" : "text-muted"}
                        >
                          {cat.count}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Recent Posts */}
            <div className="mt-7 border-t border-border-subtle pt-6">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-purple-brand">
                Recent Posts
              </h2>
              <ul className="mt-3 space-y-3.5">
                {posts.slice(0, 4).map((post) => (
                  <li key={post.slug}>
                    <Link href={`/blog/${post.slug}`} className="group block">
                      <p className="text-xs font-semibold leading-snug text-foreground group-hover:text-purple-brand">
                        {post.title}
                      </p>
                      <p className="mt-1 text-[11px] text-muted">{post.date}</p>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Subtle Inline CTA */}
            <div className="mt-7 border-t border-border-subtle pt-6">
              <p className="text-xs font-semibold text-foreground">
                Have a story or enquiry?
              </p>
              <p className="mt-1 text-xs leading-relaxed text-muted">
                Connect with our Lilongwe editorial &amp; communications desk.
              </p>
              <div className="mt-4">
                <PillButton variant="primary" href="/contact" className="w-full">
                  Contact Us
                </PillButton>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
