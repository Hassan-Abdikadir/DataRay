import Link from "next/link";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const aboutLinks = [
  {
    href: "/about/our-story",
    title: "Our Story",
    desc: "How DataRay Technologies began in Hargeisa with a focus on engineering excellence.",
  },
  {
    href: "/about/vision-mission",
    title: "Vision & Mission",
    desc: "Our long-term direction for intelligent software and the DataRay Core ecosystem.",
  },
  {
    href: "/about/values",
    title: "Our Values",
    desc: "Clarity, reliability, security, and craftsmanship in every system we deliver.",
  },
  {
    href: "/about/team",
    title: "Our Team",
    desc: "Hybrid departments and project-based engineering teams driving DataRay forward.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow={{ en: "About DataRay", so: "Ku Saabsan DataRay" }}
        title={{
          en: "Engineering Intelligent Software from Hargeisa to the World",
          so: "Dhismaha Software Casri ah oo Laga Bilaabo Hargeysa",
        }}
        description={{
          en: "DataRay Technologies is a parent software engineering company building enterprise SaaS platforms, AI solutions, and digital business infrastructure unified by DataRay Core.",
          so: "DataRay Technologies waa shirkad injineernimo software oo dhista nidaamyada SaaS, xalalka AI, iyo kaabayaasha ganacsiga ee uu mideeyo DataRay Core.",
        }}
      />

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-5 sm:grid-cols-2">
            {aboutLinks.map((item) => (
              <Link key={item.href} href={item.href} className="group block">
                <Card className="h-full transition-colors group-hover:border-primary/60">
                  <CardHeader>
                    <CardTitle className="group-hover:text-primary">
                      {item.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
