import Marquee from "react-fast-marquee";

import { cn } from "@/lib/utils";

type Company = {
  name: string;
  logo: string;
  width: number;
  height: number;
  href: string;
};

export const Logos = () => {
  const topRowCompanies = [
    {
      name: "Progressive Insurance",
      logo: "/logos/progressive-insurance.png",
      width: 143,
      height: 26,
      href: "https://progressive.com",
    }
  ];

  const bottomRowCompanies = [
    {
      name: "Cleveland State University",
      logo: "/logos/CSU-Logo.jpg",
      width: 141,
      height: 32,
      href: "https://csuohio.edu",
    }
  ];

  return (
    <section className="overflow-hidden pb-28 lg:pb-32">
      <div className="container space-y-10 lg:space-y-16">
        <div className="text-center">
          <h2 className="mb-4 text-xl text-balance md:text-2xl lg:text-3xl">
            I'm pretty damn good at what I do.
            <br className="max-md:hidden" />
            <span className="text-muted-foreground">
              Given reasonable requirements, of course.
            </span>
          </h2>
        </div>

        <div className="flex w-full flex-col items-center gap-8">
          {/* Top row */}
          <LogoRow companies={topRowCompanies} />

          {/* Bottom row */}
          <LogoRow
            companies={bottomRowCompanies}
            direction="right"
          />
        </div>
      </div>
    </section>
  );
};

type LogoRowProps = {
  companies: Company[];
  className?: string;
  direction?: "left" | "right";
};

const LogoRow = ({ companies, className, direction }: LogoRowProps) => {
  return (
    <>
      {/* Desktop static version */}
      <div className="hidden md:block w-full">
        <div
          className={cn(
            "flex flex-wrap items-center justify-center gap-x-20 gap-y-10 lg:gap-x-28",
            className,
          )}
        >
          {companies.map((company, index) => (
            <a href={company.href} target="_blank" key={index}>
              <img
                src={company.logo}
                alt={`${company.name} logo`}
                width={company.width}
                height={company.height}
                className="dark:opacity/100 object-contain opacity-50 transition-opacity hover:opacity-70 dark:invert"
              />
            </a>
          ))}
        </div>
      </div>

      {/* Mobile marquee version */}
      <div className="md:hidden w-full">
        <Marquee direction={direction} pauseOnHover>
          {companies.map((company, index) => (
            <a
              href={company.href}
              target="_blank"
              key={index}
              className="mx-8 inline-block transition-opacity hover:opacity-70"
            >
              <img
                src={company.logo}
                alt={`${company.name} logo`}
                width={company.width}
                height={company.height}
                className="object-contain"
              />
            </a>
          ))}
        </Marquee>
      </div>
    </>
  );
};