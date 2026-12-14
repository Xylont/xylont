import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { formatPostDate, type BlogPost } from "@/lib/blog";
import { Badge } from "@/components/ui/badge";

export function PostCard({ post }: { post: BlogPost }) {
  return (
    <article className="group relative rounded-2xl border border-[var(--color-border)] bg-[var(--color-card-bg)] p-6 shadow-[var(--color-card-shadow)] transition-colors hover:border-[var(--color-accent)] sm:p-8">
      <p className="text-sm text-[var(--color-text-muted)]">
        <time dateTime={post.date}>{formatPostDate(post.date)}</time>, by {post.author}
      </p>
      <h3 className="mt-3 max-w-2xl text-2xl font-semibold tracking-tight text-[var(--color-text-primary)]">
        <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0">
          {post.title}
        </Link>
      </h3>
      <p className="mt-3 max-w-2xl text-[var(--color-text-muted)]">{post.summary}</p>
      <div className="mt-5 flex flex-wrap items-center gap-2">
        {post.tags.map((tag) => (
          <Badge key={tag} variant="outline">
            {tag}
          </Badge>
        ))}
        <span className="ml-auto inline-flex items-center gap-1 text-sm font-medium text-[var(--color-accent)]">
          Read the post
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </span>
      </div>
    </article>
  );
}
