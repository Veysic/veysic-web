import Image from "next/image";
import Link from "next/link";
import { blogPosts } from "@/data/blog";
import ScrollReveal from "./ScrollReveal";
import SectionHeading from "./SectionHeading";

export default function Blog() {
  return (
    <section id="blog" className="bg-surface py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Blog"
            title="Consejos de salud, movimiento y bienestar"
          />
        </ScrollReveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-3">
          {blogPosts.map((post, i) => (
            <ScrollReveal key={post.slug} delay={i * 100}>
              <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-cream-300 border-b-2 border-b-transparent bg-surface shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-b-burgundy-500 hover:shadow-md">
                <Link href={`/blog/${post.slug}`} className="relative block aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 33vw, 100vw"
                    className="object-cover transition-transform duration-500 hover:scale-105"
                  />
                </Link>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-medium text-muted/70">
                    {post.dateLabel} · {post.readTime}
                  </p>
                  <h3 className="mt-2 text-lg font-semibold leading-snug text-cream-100">
                    <Link href={`/blog/${post.slug}`} className="hover:text-burgundy-600">
                      {post.title}
                    </Link>
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                    {post.excerpt}
                  </p>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-burgundy-600 hover:text-burgundy-700"
                  >
                    Leer más
                    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path
                        d="M3 8h10M9 4l4 4-4 4"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </Link>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
