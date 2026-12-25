import { PageHeader } from "@/components/shared/page-header";
import { ProductSearch } from "@/features/search/product-search";

export default function ProductsPage() {
  return (
    <>
      <PageHeader
        eyebrow={{ en: "Product Portfolio", so: "Badeecadaha" }}
        title={{
          en: "Enterprise Software Products",
          so: "Badeecadaha Software-ka ee Shirkadaha",
        }}
        description={{
          en: "Discover the platforms, operational tools, and engineering programs built by DataRay Technologies.",
          so: "Sahami nidaamyada iyo barnaamijyada ay dhistay DataRay Technologies.",
        }}
      />
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ProductSearch />
        </div>
      </section>
    </>
  );
}
