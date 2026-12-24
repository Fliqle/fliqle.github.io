import type { Metadata } from "next";
import Image from "next/image";
import { ProjectGrid } from "@/app/components/project-grid";
import { getProjects } from "../content/projects";

const title = "Valera Sirotkin — Designer and Art Director";
const description =
  "Valera Sirotkin's personal site: a designer with 15+ years of experience, art director and musician. Working at VK on Mail products.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    locale: "en_US",
    type: "website",
    images: [{ url: "/og-image-en.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-image-en.png"],
  },
};

export default function Home() {
  return (
    <main className="mx-auto max-w-[692px] overflow-x-hidden px-6 antialiased ">
      <h1 className="sr-only">Valera Sirotkin — product designer and design leader</h1>
      {/* Now */}
      <section className="max-w-4xl mx-auto py-12">
        <p className="mb-2">15+ years in design. I&apos;ve worked with Mail and VK, grown the Paradigm and VKUI design systems, and in recent years led product design teams.</p>
        <p className="mb-6">I help turn complex products and processes into clear systems — from a single user scenario to a design team.</p>
        <h2 id="2019-2021" className="font-medium mb-4 mt-12">What I do</h2>
        <div className="flex items-start gap-3">
          <Image src="/svg/product-design.svg" alt="" width={28} height={28} className="shrink-0 dark:invert" />
          <div>
            <h3>Product Design</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">Complex user scenarios, information architecture, product experiments.</p>
          </div>
        </div>
        <div className="mt-6 flex items-start gap-3">
          <Image src="/svg/design-systems.svg" alt="" width={28} height={28} className="shrink-0 dark:invert" />
          <div>
            <h3>Design systems</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">Architecture, tokens, components, theming, Figma ↔ code.</p>
          </div>
        </div>
        <div className="mt-6 flex items-start gap-3">
          <Image src="/svg/leadership.svg" alt="" width={28} height={28} className="shrink-0 dark:invert" />
          <div>
            <h3>Design leadership</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">Teams, hiring, developing designers, processes, design quality.</p>
          </div>
        </div>
        <div className="mt-6 flex items-start gap-3">
          <Image src="/svg/strategy.svg" alt="" width={28} height={28} className="shrink-0 dark:invert" />
          <div>
            <h3>Design strategy</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">Priorities, systemic change, aligning design and product.</p>
          </div>
        </div>

        {/* Projects */}
        <section className="mt-16">
          <h2 className="font-medium mb-1">Projects</h2>

          <ProjectGrid projects={getProjects("en")} />
        </section>

      </section>
    </main>
  );
}
