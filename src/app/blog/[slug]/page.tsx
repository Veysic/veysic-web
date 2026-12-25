import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { blogPosts } from "@/data/blog";
import { site } from "@/lib/site";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [{ url: post.image, width: 1200, height: 750, alt: post.imageAlt }],
      type: "article",
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  const otherPosts = blogPosts.filter((p) => p.slug !== slug).slice(0, 2);

  return (
    <>
      <Navbar />
      <main className="pt-24">
        <article className="mx-auto max-w-3xl px-5 py-14 lg:px-8">
          <Link
            href="/#blog"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-burgundy-600 hover:text-burgundy-700"
          >
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M13 8H3M7 4 3 8l4 4"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Volver al blog
          </Link>

          <p className="mt-6 text-sm font-medium text-muted/70">
            {post.dateLabel} · {post.readTime} · Por {post.author}
          </p>
          <h1 className="mt-3 text-3xl font-light leading-tight text-cream-100 sm:text-4xl">
            {post.title}
          </h1>

          <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-3xl shadow-md ring-1 ring-cream-300">
            <Image
              src={post.image}
              alt={post.imageAlt}
              fill
              sizes="(min-width: 1024px) 768px, 100vw"
              className="object-cover"
              priority
            />
          </div>

          <div className="prose-veysic mt-10 space-y-5 text-base leading-relaxed text-muted">
            {post.content.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-12 rounded-2xl border border-cream-300 bg-surface p-6 sm:p-8">
            <h2 className="text-lg font-semibold text-cream-100">
              ¿Quieres que te ayudemos?
            </h2>
            <p className="mt-2 text-sm text-muted">
              Reserva una valoración con nuestro equipo y te orientamos sobre el
              mejor tratamiento para tu caso.
            </p>
            <a
              href={site.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center justify-center rounded-full bg-burgundy-600 px-6 py-3 text-sm font-semibold text-[#1C1C1E] hover:bg-burgundy-500"
            >
              Reservar cita
            </a>
          </div>

          {otherPosts.length > 0 && (
            <div className="mt-14 border-t border-cream-300 pt-10">
              <h2 className="text-lg font-semibold text-cream-100">
                Más artículos
              </h2>
              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                {otherPosts.map((p) => (
                  <Link
                    key={p.slug}
                    href={`/blog/${p.slug}`}
                    className="group block overflow-hidden rounded-2xl border border-cream-300"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden">
                      <Image
                        src={p.image}
                        alt={p.imageAlt}
                        fill
                        sizes="(min-width: 1024px) 25vw, 100vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-4">
                      <p className="text-sm font-medium text-cream-100 group-hover:text-burgundy-600">
                        {p.title}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </article>
      </main>
      <Footer />
    </>
  );
}
