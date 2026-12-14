import type { Metadata } from "next";
import { getAllPosts } from "@/lib/blog";
import { PageHeader } from "@/components/marketing/page-header";
import { PostCard } from "@/components/blog/post-card";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Research and notes from Xylont on how software engineering is changing, with the data and methods published alongside.",
  alternates: { canonical: "/blog" },
};

export default function BlogIndexPage() {
  const posts = getAllPosts();

  return (
    <>
      <PageHeader
        title="Blog"
        lead="Research and notes on how software engineering is changing. Where a post rests on data, the data and the method are published with it."
      />
      <div className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="sr-only">All posts</h2>
        <div className="grid gap-6">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </div>
    </>
  );
}
