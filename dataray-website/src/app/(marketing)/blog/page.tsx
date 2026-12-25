import Link from "next/link";
import { blogPosts } from "@/data/blog";
import { PageHeader } from "@/components/shared/page-header";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function BlogPage() {
  return (
    <>
      <PageHeader
        eyebrow={{ en: "Blog", so: "Blog-ga" }}
        title={{
          en: "Engineering & Product Insights",
          so: "Falanqaynta Injineerinka & Badeecadaha",
        }}
        description={{
          en: "Notes on architecture, design systems, and software engineering from DataRay Technologies.",
          so: "Qoraallo ku saabsan qaab-dhismeedka, design system-ka, iyo injineerinka software-ka.",
        }}
      />
      <section className="py-16">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          {blogPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group block"
            >
              <Card className="h-full transition-colors group-hover:border-primary/60">
                <CardHeader>
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="secondary">{post.category}</Badge>
                    <span className="font-mono text-xs text-muted-foreground">
                      {post.publishedAt}
                    </span>
                  </div>
                  <CardTitle className="mt-3 group-hover:text-primary">
                    {post.title}
                  </CardTitle>
                  <CardDescription>{post.summary}</CardDescription>
                </CardHeader>
                <CardContent>
                  <span className="font-mono text-xs text-primary">
                    Read article →
                  </span>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
