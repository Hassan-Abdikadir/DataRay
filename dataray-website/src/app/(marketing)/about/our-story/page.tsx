import { PageHeader } from "@/components/shared/page-header";

export default function OurStoryPage() {
  return (
    <>
      <PageHeader
        eyebrow={{ en: "Our Story", so: "Sheekadeena" }}
        title={{
          en: "Built to Solve Real Operational Challenges",
          so: "Loo Dhisay in Lagu Xalliyo Caqabadaha Dhabta ah",
        }}
        description={{
          en: "Founded in Hargeisa, Somaliland, DataRay Technologies grew out of a clear need for dependable, locally grounded, internationally architected enterprise software.",
          so: "Waxaa lagu aasaasay Hargeysa, Somaliland, iyadoo laga duulayo baahida loo qabo software lagu kalsoonaan karo oo heer caalami ah.",
        }}
      />
      <section className="py-16">
        <div className="mx-auto max-w-3xl space-y-6 px-4 text-sm text-muted-foreground leading-relaxed sm:px-6 sm:text-base">
          <p>
            Organizations across growing markets often rely on fragmented tools
            and manual spreadsheets to run billing, inventory, accounting, and
            human resources. DataRay Technologies was established to replace
            that fragmentation with coherent, engineering-led software systems.
          </p>
          <p>
            From SomBill ERP and SmartLedger to MaamulHR, SmartQueue,
            SecureScan, and FullStack Academy, every product in our portfolio
            addresses a specific operational discipline while preparing to
            connect through DataRay Core.
          </p>
        </div>
      </section>
    </>
  );
}
