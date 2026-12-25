import Link from "next/link";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function CareersPage() {
  return (
    <>
      <PageHeader
        eyebrow={{ en: "Careers", so: "Shaqooyinka" }}
        title={{
          en: "Build Enterprise Technology in Hargeisa",
          so: "Ka Dhiso Teknoolajiyad Casri ah Hargeysa",
        }}
        description={{
          en: "We welcome engineers, product designers, and problem-solvers who care deeply about software quality.",
          so: "Waxaan soo dhaweyneynaa injineero, naqshadeeyeyaal, iyo xirfadlayaal jecel tayada software-ka.",
        }}
      />
      <section className="py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <Card>
            <CardHeader>
              <CardTitle>Open Talent Network</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm text-muted-foreground">
              <p>
                Interested in joining our Software Engineering, AI & Data
                Science, Cybersecurity, or Product teams? Send your portfolio or
                GitHub profile to our team.
              </p>
              <Link href="/contact?topic=careers">
                <Button>Submit Your Profile</Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>
    </>
  );
}
