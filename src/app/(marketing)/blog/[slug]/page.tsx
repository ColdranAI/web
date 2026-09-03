import { getBlogPost } from "@/lib/mdx";
import Link from "@/components/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Calendar, User, Clock } from "lucide-react";
import type { Route } from "./+types/page";

export function loader({ params }: Route.LoaderArgs) {
  const post = getBlogPost(params.slug);
  if (!post) {
    throw new Response("Not Found", { status: 404 });
  }
  return { post };
}

export const meta = ({ data }: Route.MetaArgs) => {
  if (!data) return [{ title: "Blog Post Not Found" }];
  const { post } = data;
  return [
    { title: `${post.title} | Blog` },
    { name: "description", content: post.description },
    { name: "keywords", content: post.tags?.join(", ") },
    { property: "og:title", content: post.title },
    { property: "og:description", content: post.description },
    { property: "og:type", content: "article" },
  ];
};

export default function BlogPostPage({ loaderData }: Route.ComponentProps) {
  const { post } = loaderData;
  const readingTime = 5;

  return (
    <div className="max-w-4xl mx-auto px-4 lg:px-6 py-12">
      <div className="mb-8">
        <Link href="/blog">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Blog
          </Button>
        </Link>
      </div>

      <header className="mb-12">
        {post.tags && post.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {post.tags.map((tag) => (
              <Badge key={tag} variant="secondary">
                {tag}
              </Badge>
            ))}
          </div>
        )}

        <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
          {post.title}
        </h1>

        <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
          {post.description}
        </p>

        <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground border-b pb-6">
          {post.author && (
            <div className="flex items-center gap-2">
              <User className="h-4 w-4" />
              <span>{post.author}</span>
            </div>
          )}
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            <span>
              {new Date(post.date).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4" />
            <span>{readingTime} min read</span>
          </div>
        </div>
      </header>

      <article className="prose prose-lg max-w-none prose-neutral dark:prose-invert">
        <pre className="whitespace-pre-wrap">{post.content}</pre>
      </article>

      <footer className="mt-16 pt-8 border-t">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
          <div>
            <h3 className="font-semibold mb-2">Enjoyed this article?</h3>
            <p className="text-muted-foreground text-sm">
              Share it with your network or subscribe for more insights.
            </p>
          </div>
          <div className="flex gap-3">
            <Link href="/enterprise-contact">
              <Button size="sm">Subscribe</Button>
            </Link>
            <Link href="/case-studies">
              <Button variant="outline" size="sm">
                View Case Studies
              </Button>
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
