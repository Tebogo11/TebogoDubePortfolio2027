"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Award,
  Bot,
  House,
  LayoutGrid,
  Brain,
  SquareUser,
  type LucideIcon,
  Menu,
} from "lucide-react";
import Container from "../generic/container";
import { useEffect, useState } from "react";
import CloseButton from "./closebutton";

const links: { href: string; label: string; icon: LucideIcon }[] = [
  { href: "/", label: "Home", icon: House },
  { href: "/projects", label: "Projects", icon: LayoutGrid },
  { href: "/skills", label: "Skills", icon: Brain },
  { href: "/aiusage", label: "How I use AI", icon: Bot },
  { href: "/certificates", label: "Certificates", icon: Award },
  { href: "/contact", label: "Contact", icon: SquareUser },
];

const socials: { href: string; label: string; path: string }[] = [
  {
    href: "https://github.com/Tebogo11",
    label: "GitHub",
    path: "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12",
  },
  {
    href: "https://www.youtube.com/@SYNTHv3",
    label: "YouTube",
    path: "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",
  },
  {
    href: "https://www.linkedin.com/in/tebogo-dube/",
    label: "LinkedIn",
    path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.06 2.06 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065m1.782 13.019H3.555V9h3.564zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0z",
  },
];

const itemClass =
  "flex items-center gap-3 font-sans text-[13px] font-semibold uppercase leading-none tracking-[0.14em] text-background transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-aqua";

const Sidenav = () => {
  const [isOpen, setIsOpen] = useState(false);
  const toggleMenu = () => setIsOpen(!isOpen);
  const pathname = usePathname();

  useEffect(() => {
    if (pathname.includes("/projects")) {
      setIsOpen(false);
    }
  }, [pathname]);

  return (
    <aside className="flex flex-col gap-[10px] w-full md:w-1/4g w-full shrink-0 flex-col md:min-h-[calc(100dvh-20px)] md:w-64">
      <Container className="flex flex-row justify-between  items-center h-fit">
        <div className="flex w-full flex-col max-w-[90%] md:max-w-full">
          <div className="font-sans text-[13px] md:text-[15px] font-extrabold uppercase leading-[1.15] tracking-[0.16em] text-background">
            Tebogo Dube
          </div>
          <h4 className=" leading-3 line-clamp-1 md:line-clamp-2  p-0  md:mt-2 text-accent text-[10px] md:text-[12px] font-light uppercase  tracking-[-0.05em] box-shadow-lg shadow-aqua  ">
            Full-Stack Software Developer React, Next.js & React Native
          </h4>
        </div>
        <div className="flex flex-row justify-between items-center h-fit cursor-pointer text-primary md:hidden ">
          {isOpen ? (
            <CloseButton onClick={toggleMenu} />
          ) : (
            <Menu className="size-8 text-background " onClick={toggleMenu} />
          )}
        </div>
      </Container>
      <Container
        className={`flex max-w-[calc(100vw-30px)] max-h-[calc(100dvh-83px)] md:w-full md:h-full flex-col ${isOpen ? "block" : "hidden"} md:block absolute top-[73px] md:top-0 left-5 md:left-0 right-5 md:right-0 w-full h-full md:relative z-50`}
      >
        <div className="flex flex-1 flex-col px-2 py-2">
          <nav className="flex flex-col gap-6" aria-label="Primary">
            {links.map(({ href, label, icon: Icon }) => {
              const active =
                href === "/" ? pathname === "/" : pathname.startsWith(href);
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={`${itemClass} ${active ? "text-white" : "text-background"}`}
                >
                  <Icon
                    className="size-[18px] shrink-0"
                    strokeWidth={2.25}
                    aria-hidden
                  />
                  {label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-10 flex items-center gap-5 md:mt-auto md:pt-8 ">
            {socials.map(({ href, label, path }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="text-background transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-aqua"
              >
                <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
                  <path fill="currentColor" d={path} />
                </svg>
              </a>
            ))}
          </div>
        </div>
      </Container>
    </aside>
  );
};

export default Sidenav;
