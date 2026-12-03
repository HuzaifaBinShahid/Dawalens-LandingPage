import { SiteFooter } from "@/app/sections/CTAFooter";
import { HelpTabs } from "@/components/ui/HelpTabs";
import { Nav } from "@/components/ui/Nav";

/** The frame shared by the privacy, terms, delete account and support pages. */
export default function HelpLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <header>
        <Nav />
      </header>
      <div className="bg-[color:var(--color-hero-bg)] px-4 sm:px-8 md:px-14 pt-28 md:pt-32">
        <div className="mx-auto max-w-[1080px]">
          <HelpTabs />
        </div>
      </div>
      {children}
      <SiteFooter />
    </>
  );
}
