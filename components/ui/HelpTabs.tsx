"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutGroup, motion, MotionConfig } from "motion/react";
import { FileText, LifeBuoy, ShieldCheck, Trash2 } from "lucide-react";

const TABS = [
  { href: "/privacy", label: "Privacy", hint: "What we collect", icon: ShieldCheck },
  { href: "/terms", label: "Terms", hint: "Using the app", icon: FileText },
  { href: "/delete-account", label: "Delete account", hint: "Remove your data", icon: Trash2 },
  { href: "/support", label: "Support", hint: "Talk to us", icon: LifeBuoy },
];

const spring = { type: "spring", stiffness: 420, damping: 34 } as const;

/**
 * Lives in the shared layout, so it stays mounted between these pages and the
 * highlight can glide from the old tab to the new one.
 */
export function HelpTabs() {
  const pathname = usePathname();
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    // "user" turns the gliding off for people who ask their device for less motion.
    <MotionConfig reducedMotion="user">
      <LayoutGroup id="help-tabs">
        <nav aria-label="Help pages">
          <ul
            onMouseLeave={() => setHovered(null)}
            className="grid grid-cols-4 gap-1 rounded-2xl border border-white bg-white/65 p-1.5 shadow-[0_18px_50px_-24px_rgba(0,73,142,0.45)] backdrop-blur-xl"
          >
            {TABS.map(({ href, label, hint, icon: Icon }) => {
              const active = pathname === href;
              return (
                <li key={href} className="relative">
                  {hovered === href && !active && (
                    <motion.span
                      layoutId="hover"
                      transition={spring}
                      className="absolute inset-0 rounded-xl bg-[color:var(--color-primary-tint)]"
                    />
                  )}
                  {active && (
                    <motion.span
                      layoutId="active"
                      transition={spring}
                      className="absolute inset-0 rounded-xl bg-gradient-to-br from-[#1a7fe0] to-[color:var(--color-primary-dark)] shadow-[0_10px_24px_-10px_rgba(0,95,184,0.8)]"
                    />
                  )}
                  <Link
                    href={href}
                    aria-current={active ? "page" : undefined}
                    onMouseEnter={() => setHovered(href)}
                    onFocus={() => setHovered(href)}
                    onBlur={() => setHovered(null)}
                    className={`group relative flex h-full flex-col items-center gap-2 rounded-xl px-1 py-3 text-center transition-[color,transform] duration-300 active:scale-[0.97] md:flex-row md:gap-3 md:px-4 md:text-left ${
                      active ? "text-white" : "text-[color:var(--color-ink)]"
                    }`}
                  >
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-all duration-300 group-hover:-translate-y-0.5 group-hover:-rotate-6 motion-reduce:transform-none ${
                        active
                          ? "bg-white/20 text-white"
                          : "bg-[color:var(--color-primary-tint)] text-[color:var(--color-primary)] group-hover:bg-white"
                      }`}
                    >
                      <Icon size={18} strokeWidth={1.9} aria-hidden />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[12px] font-semibold leading-tight md:text-[14px]">{label}</span>
                      <span
                        className={`mt-0.5 hidden text-[12px] leading-tight md:block ${
                          active ? "text-white/80" : "text-[color:var(--color-slate)]"
                        }`}
                      >
                        {hint}
                      </span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </LayoutGroup>
    </MotionConfig>
  );
}
