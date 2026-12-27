import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ProjectsGallery } from "@/components/ProjectsGallery";
import { SITE_URL } from "@/lib/business";

export const metadata: Metadata = {
  title: "Projects Gallery | uPVC & Modular Cupboards in Vijayawada & Outstation",
  description:
    "Explore completed uPVC doors & windows, floor-to-ceiling modular wardrobes, and outstation residential projects by V Group across Vijayawada, Guntur & Andhra Pradesh.",
  alternates: {
    canonical: `${SITE_URL}/projects`,
  },
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Project Portfolio"
        title="Crafted Across Vijayawada & Outstation Homes."
        description="Filter our recent installations by uPVC fenestration, modular cupboards, or outstation residences. Inspect exact specifications or request a similar quote."
      />
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <ProjectsGallery />
        </div>
      </section>
    </>
  );
}
