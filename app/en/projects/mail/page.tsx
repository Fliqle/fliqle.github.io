import type { Metadata } from "next";
import Link from "next/link";
import { ProjectBanner } from "../../../project-banner";
import { ArticleNav } from "../../../article-nav";
import { ZoomableImage } from "@/app/zoomable-image";
import { ProjectLinks } from "@/app/project-links";
import mailBanner from "../../../../public/Mail.png";
import productImage from "../../../../public/projects/inside/mail/mail-case-product.webp";
import productFullSize from "../../../../public/projects/inside/mail/mail-case-product-full.webp";
import systemsImage from "../../../../public/projects/inside/mail/mail-case-systems.webp";
import systemsFullSize from "../../../../public/projects/inside/mail/mail-case-systems-full.webp";
import startPageImage from "../../../../public/projects/inside/mail/mail-case-start-page.webp";
import startPageFullSize from "../../../../public/projects/inside/mail/mail-case-start-page-full.webp";
import webNavigationImage from "../../../../public/projects/inside/mail/mail-case-web-navigation.webp";
import webNavigationFullSize from "../../../../public/projects/inside/mail/mail-case-web-navigation-full.webp";

export const metadata: Metadata = {
  title: "Mail — Valera Sirotkin",
  description: "Case study: systemic design of Mail, 2019–2026.",
};

export default function MailProject() {
  return (
    <main className="project-page mx-auto max-w-[692px] px-6 antialiased mt-12">
      <ArticleNav
        sections={[
          { id: "2019-2021", label: "2019–2021: product design" },
          { id: "2021-2025", label: "2021–2025: from individual products to systems" },
          { id: "2025-2026", label: "2025–2026: from designer to design lead" },
          { id: "core-tasks", label: "My core responsibilities" },
          { id: "what-we-shipped", label: "What we shipped" },
          { id: "design-leadership", label: "Design leadership" },
        ]}
      />
      <Link
        href="/en"
        className="inline-flex h-[22px] items-center rounded-full border border-gray-300 px-2 text-xs text-gray-500 no-underline hover:bg-gray-100 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-neutral-800"
      >
        Back home
      </Link>

      <h1 className="text-lg sm:text-2xl font-medium mt-4 mb-2">Mail</h1>
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">2019–2026</p>

      <ProjectBanner src={mailBanner} alt="Mail" />

      <div className="text-sm text-gray-500 dark:text-gray-400 space-y-4 mb-6">
        <p>
          7 years working on Mail products. Started as a product designer, shipping new scenarios
          inside Mail and working on portal navigation and payments. Later focused on design
          systems and scaling solutions across products. For the last two years, led Mail&apos;s
          product design team.
        </p>
      </div>

      <div className="project-copy text-gray-700 dark:text-gray-300 space-y-2 mb-48 leading-relaxed">
        <h2 id="2019-2021">2019–2021: product design</h2>

        <p className="mb-6">
          <strong>My role:</strong> Product Design · UX · User Flows
        </p>

        <p className="mb-6">
          I redesigned the shared navigation that connected Mail products and included both the product and account menus. The goal was to refresh the interface and make it easier to move between products in the ecosystem.
        </p>

        <p className="mb-6">
          I helped launch the Payments section in Mail. The idea was to use information already found in incoming emails, such as bills, receipts, and other financial documents, so users could act on it directly in Mail.
        </p>

        <p className="mb-6">
          Users could pay bills, manage recurring payments, and view their transaction history. At launch, the service supported payments to thousands of companies across several everyday categories.
        </p>

        <p className="mb-6">
          I designed the section from scratch, defining its structure, core scenarios, and user flows.
        </p>

        <ZoomableImage
          src={productImage}
          fullSizeSrc={productFullSize}
          alt="Shared navigation and the Payments section"
          sizes="(max-width: 692px) 100vw, 692px"
          className="rounded-xl mt-3 mb-12 w-full h-auto"
        />

        <h2 id="2021-2025">2021–2025: from individual products to systems</h2>

        <p className="mb-6">
          <strong>My role:</strong> Senior Product Designer · UX · User Flows · Design Systems
        </p>

        <p className="mb-6">
          In 2021, I shifted my focus to design systems. I spent more time building shared infrastructure that let teams reuse solutions across products.
        </p>

        <p className="mb-6">
          The first few seconds of launch shaped how fast an app felt. I reviewed the launch flow, compared competing apps, and examined the interface states users saw while waiting. Working with engineers, we optimized startup and refined loading skeletons and interface feedback.
        </p>

        <p className="mb-6">
          <strong>Result:</strong> app launch time fell by about <strong>30%</strong>. Complaints about performance also decreased in the App Store and Google Play.
        </p>

        <p className="mb-6">
          VK Workspace products use Paradigm as their technical foundation while following the VK Tech visual language. I designed <strong>Paradigm Tech</strong>, a theme that preserves the VK Tech visual identity on Paradigm’s shared architecture. Its color and typography tokens are documented in Figma and integrated into the codebase as a separate module.
        </p>

        <p className="mb-6">
          <strong>Result:</strong> new products can use a shared foundation without building separate design systems or duplicating work.
        </p>

        <p className="mb-6">
          The Help team often asked designers to make small updates. I proposed letting the product team make routine changes directly and created a central file with key screens and templates. Ready-to-use elements and constraints helped the team keep the product visually consistent.
        </p>

        <p className="mb-6">
          <strong>Result:</strong> the Help team could handle routine updates independently and consult designers when needed.
        </p>

        <ZoomableImage
          src={systemsImage}
          fullSizeSrc={systemsFullSize}
          alt="Examples of design systems work across Mail products"
          sizes="(max-width: 692px) 100vw, 692px"
          className="rounded-xl mt-3 mb-12 w-full h-auto"
        />

        <h2 id="2025-2026">2025–2026: from designer to design lead</h2>

        <p className="mb-6">
          In 2025, I moved from product and systems design into leading a product design team. I started with two designers exploring new opportunities and running experiments in Mail. The team later grew to five designers.
        </p>

        <p className="mb-6">
          I focused on setting direction, assigning work, collaborating with product managers, and helping designers take ownership of major areas of the product.
        </p>

        <h3 id="core-tasks">My core responsibilities</h3>

        <ul className="list-disc space-y-2 pl-5">
          <li>Setting design priorities with the product team.</li>
          <li>Assigning work across the team.</li>
          <li>Hiring and onboarding designers.</li>
          <li>Taking part in performance reviews.</li>
          <li>Helping designers grow and work more independently.</li>
          <li>Collaborating with other design teams.</li>
        </ul>

        <h3 id="what-we-shipped">What we shipped</h3>

        <p className="mb-6">
          One area of focus was exploring new ways people could use Mail.
        </p>

        <p className="mb-6">
          In the mobile app, we redesigned navigation in the <strong>Shopping</strong> section to make cashback, the storefront, and discounts easier to find and understand. I helped shape the solution, prepare the designs for implementation, and conduct UX research with users.
        </p>

        <p className="mb-6">
          <strong>84%</strong> of users found the new interface easier to use, <strong>83%</strong> found it clearer and better organized, and <strong>81%</strong> responded positively to the new navigation.
        </p>

        <p className="mb-6">
          We also experimented with a split-screen, widget-based start page. The idea was to give users access to several key tasks directly from the start page. For me, this was a shift from designing an interface to exploring new product models.
        </p>

        <ProjectLinks
          links={[
            {
              href: "https://vk.company/ru/press/releases/12492/",
              title: "Mail introduced a new start page with smart widgets",
              description: "VK press release · In Russian",
            },
          ]}
        />

        <ZoomableImage
          src={startPageImage}
          fullSizeSrc={startPageFullSize}
          alt="The new Mail start page with widgets"
          sizes="(max-width: 692px) 100vw, 692px"
          className="rounded-xl mt-3 mb-12 w-full h-auto"
        />

        <p className="mb-6">
          We redesigned navigation in Mail’s web version to encourage people to use more products in the ecosystem. I helped define the structure and key interactions, then continued developing the solution with the product team. The average number of products used per person increased.
        </p>

        <ProjectLinks
          links={[
            {
              href: "https://vk.company/ru/press/releases/12529/",
              title: "Mail unified work and everyday services in a single web navigation",
              description: "VK press release · In Russian",
            },
          ]}
        />

        <ZoomableImage
          src={webNavigationImage}
          fullSizeSrc={webNavigationFullSize}
          alt="Shared web navigation for Mail services"
          sizes="(max-width: 692px) 100vw, 692px"
          className="rounded-xl mt-3 mb-12 w-full h-auto"
        />

        <h3 id="design-leadership">Design leadership</h3>

        <p className="mb-6">
          As the team grew, I wanted to make our work easier to track and plan.
        </p>

        <p className="mb-6">
          I introduced detailed Jira reports, updated the task template, set up weekly sprint reporting, and broke large product tasks into smaller pieces. That helped us understand the team’s workload, plan resources, and spot potential delays earlier.
        </p>

        <p className="mb-6">
          The number of tasks carried over from sprint to sprint for more than four sprints fell by <strong>80%</strong>.
        </p>

        <p className="mb-6">
          I also made designers regular participants in discovery meetings and set up a process for documenting, scoring, and planning product hypotheses.
        </p>

        <p className="mb-6">
          Designers’ hypotheses became part of the shared product roadmap. Our goal was for designers to propose <strong>20%</strong> of the hypotheses in the overall product backlog. The actual share reached <strong>25%</strong>.
        </p>
      </div>
    </main>
  );
}
