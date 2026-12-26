"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Lenis from "lenis";
import type { ReactNode } from "react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface ScrollRevealProps {
  children: ReactNode;
}

/** Groups whose children enter one after another. */
const STAGGER_GROUPS = [
  ".service-index",
  ".approach-steps",
  ".faq-list",
  ".point-list",
  ".contact-methods",
  ".svc-steps",
  ".svc-checks",
  ".svc-cards",
  ".svc-more-grid",
  ".svc-faq-list",
  ".svc-related-list",
  ".about-expertise-list",
  ".solutions-strip",
  ".information-copy",
  ".legal-sections",
];

/** Single elements that rise into place as their section arrives. */
const SINGLE_REVEALS = [
  ".kicker",
  "h2",
  ".section-header > p",
  ".prose > p",
  ".closing-inner > *",
  ".cta-copy > *",
  ".cta-brand",
  ".svc-block-index",
  ".svc-block-lead",
  ".svc-intro-inner > *",
  ".svc-statement-inner > *",
  ".svc-closing-inner > *",
  ".svc-faq-header .svc-eyebrow",
  ".about-closing-line",
  ".about-closing .button",
  ".svc-related-title",
  ".information-preface",
  ".legal-intro",
  ".legal-help-inner > *",
];

const HERO_SEQUENCE = [
  ".breadcrumb",
  ".kicker",
  "h1",
  ".lead",
  ".hero-actions",
  ".page-hero-inner > .button",
  ".contact-methods",
  ".contact-office",
  ".contact-form-card",
  ".contact-details > div",
  ".contact-source-note",
  ".contact-company",
  ".svc-breadcrumb",
  ".svc-hero-kicker",
  ".svc-hero-lead",
  ".svc-hero-actions",
  ".svc-glance",
  ".legal-meta",
];

const EASE = "expo.out";

/*
  Reveals animate opacity only, never visibility: content waiting to be revealed
  must stay in the accessibility tree so screen readers can reach every heading
  and link (IS 5568 / WCAG 1.3.1, 2.4.3).
*/

export default function ScrollReveal({ children }: ScrollRevealProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  // iOS Safari only applies :active (the buttons' pressed state) once a touch listener exists.
  useEffect(() => {
    const noop = () => {};
    document.addEventListener("touchstart", noop, { passive: true });
    return () => document.removeEventListener("touchstart", noop);
  }, []);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;

      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        // Inertia scrolling: eases the page instead of jumping per wheel tick.
        const lenis = new Lenis({
          duration: 1.15,
          easing: (t) => 1 - Math.pow(1 - t, 4),
          smoothWheel: true,
          anchors: { offset: -110 },
        });
        const raf = (time: number) => lenis.raf(time * 1000);
        lenis.on("scroll", ScrollTrigger.update);
        gsap.ticker.add(raf);
        gsap.ticker.lagSmoothing(0);

        // Hero: a soft staggered entrance on load.
        const hero = root.querySelector<HTMLElement>(".home-hero, .page-hero, .svc-hero");
        if (hero) {
          const heroItems = HERO_SEQUENCE.flatMap((selector) =>
            gsap.utils.toArray<HTMLElement>(hero.querySelectorAll(selector)),
          );
          // Phones only slide the text in: if a phone browser pauses the animation
          // (in-app browsers, power saving), the text is still there to read.
          const phone = window.matchMedia("(max-width: 680px)").matches;
          gsap.from(heroItems, {
            ...(phone ? {} : { opacity: 0 }),
            y: 34,
            duration: 1.3,
            ease: EASE,
            stagger: 0.09,
            delay: 0.05,
          });
          // Safety net: whatever happens to the animation, the hero text ends up shown.
          const heroSafety = window.setTimeout(() => {
            gsap.set(heroItems, { opacity: 1, y: 0 });
          }, 3000);
          window.addEventListener("pagehide", () => window.clearTimeout(heroSafety), { once: true });

          gsap.from(hero.querySelectorAll(".brand-motif"), {
            opacity: 0,
            scale: 0.94,
            duration: 1.8,
            ease: EASE,
            delay: 0.2,
          });

          // Hero copy drifts and fades gently as it scrolls away.
          gsap.to(hero.querySelectorAll(".home-hero-inner, .page-hero-inner, .svc-hero-inner"), {
            yPercent: -12,
            opacity: 0.85,
            ease: "none",
            scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true },
          });
        }

        // Home hero photo settles in, then drifts slower than the page.
        const heroPhoto = root.querySelector<HTMLElement>(".home-hero-image img");
        if (heroPhoto) {
          gsap.fromTo(heroPhoto, { scale: 1.14 }, { scale: 1.04, duration: 2.6, ease: EASE });
          gsap.to(heroPhoto, {
            yPercent: 8,
            ease: "none",
            scrollTrigger: { trigger: heroPhoto.closest("section") ?? heroPhoto, start: "top top", end: "bottom top", scrub: true },
          });
        }

        // The big footer wordmark rises and opens its letter spacing as the footer arrives.
        const wordmark = document.querySelector<HTMLElement>(".footer-wordmark");
        if (wordmark) {
          gsap.from(wordmark, {
            yPercent: 35,
            opacity: 0,
            letterSpacing: "-0.02em",
            duration: 1.6,
            ease: EASE,
            scrollTrigger: { trigger: wordmark, start: "top 95%", once: true },
          });
        }

        // Decorative logo marks move slower than the page for depth.
        gsap.utils
          .toArray<HTMLElement>("[data-parallax]", root)
          .forEach((element) => {
            const speed = Number(element.dataset.parallax ?? 18);
            gsap.to(element, {
              yPercent: speed,
              rotate: speed / 3,
              ease: "none",
              scrollTrigger: {
                trigger: element.closest("section") ?? element,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            });
          });

        const sections = gsap.utils.toArray<HTMLElement>(
          "section:not(.home-hero):not(.page-hero):not(.svc-hero):not(.about-hero):not(.consult):not(.scroll-story)",
          root,
        );

        const groupItems = sections.flatMap((section) =>
          STAGGER_GROUPS.flatMap((selector) =>
            Array.from(section.querySelectorAll<HTMLElement>(`${selector} > *`)),
          ),
        );
        const groupSet = new Set(groupItems);

        const singles = sections
          .flatMap((section) =>
            SINGLE_REVEALS.flatMap((selector) =>
              Array.from(section.querySelectorAll<HTMLElement>(selector)),
            ),
          )
          .filter((element, index, all) => all.indexOf(element) === index)
          // Skip anything already animated as part of a parent or group.
          .filter((element) => {
            let parent = element.parentElement;
            while (parent && parent !== root) {
              if (groupSet.has(parent)) return false;
              parent = parent.parentElement;
            }
            return !groupSet.has(element);
          });

        // Section headings wipe up from a mask; everything else fades and rises.
        const headings = singles.filter((element) => element.matches("h2"));
        const headingSet = new Set(headings);
        const risers = [...singles.filter((element) => !headingSet.has(element)), ...groupItems];
        const revealTargets = [...headings, ...risers];
        gsap.set(risers, { opacity: 0, y: 40 });
        gsap.set(headings, { opacity: 0, y: 28, clipPath: "inset(0 0 100% 0)" });

        ScrollTrigger.batch(headings, {
          start: "top 88%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              clipPath: "inset(0 0 -15% 0)",
              duration: 1.35,
              ease: EASE,
              stagger: 0.1,
              overwrite: true,
            }),
        });

        ScrollTrigger.batch(risers, {
          start: "top 90%",
          once: true,
          interval: 0.08,
          batchMax: 8,
          onEnter: (batch) =>
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              duration: 1.25,
              ease: EASE,
              stagger: 0.085,
              overwrite: true,
            }),
        });

        // About page: its own choreography on top of the shared reveals.
        const aboutHero = root.querySelector<HTMLElement>(".about-hero");
        if (aboutHero) {
          const intro = gsap.timeline({ defaults: { ease: EASE, duration: 1.3 }, delay: 0.05 });
          intro
            .from(aboutHero.querySelectorAll(".about-breadcrumb, .about-eyebrow"), { opacity: 0, y: 24, stagger: 0.08 })
            .from(aboutHero.querySelector(".about-eyebrow-rule"), { scaleX: 0, transformOrigin: "right center", duration: 1 }, "<0.2")
            .from(aboutHero.querySelector("h1"), { opacity: 0, y: 46, duration: 1.4 }, "<0.05")
            .from(aboutHero.querySelector(".about-hero-side"), { opacity: 0, x: -40, duration: 1.4 }, "<0.15")
            .from(aboutHero.querySelector(".about-hero-logo"), { opacity: 0, scale: 0.8, rotate: -8, duration: 1.4 }, "<0.1")
            .from(aboutHero.querySelectorAll(".about-hero-side p"), { opacity: 0, y: 20, stagger: 0.1 }, "<0.2");

          gsap.from(aboutHero.querySelectorAll(".brand-motif"), { opacity: 0, scale: 0.9, duration: 2, ease: EASE, delay: 0.2 });

          // The title and the side column part slightly as the band scrolls away.
          gsap.to(aboutHero.querySelector(".about-hero-copy"), {
            yPercent: -18,
            opacity: 0.7,
            ease: "none",
            scrollTrigger: { trigger: aboutHero, start: "top top", end: "bottom top", scrub: true },
          });
          gsap.to(aboutHero.querySelector(".about-hero-side"), {
            yPercent: -8,
            ease: "none",
            scrollTrigger: { trigger: aboutHero, start: "top top", end: "bottom top", scrub: true },
          });
        }

        const bento = root.querySelector<HTMLElement>(".about-bento");
        if (bento) {
          const cards = gsap.utils.toArray<HTMLElement>(bento.querySelectorAll(".about-card"));
          // Cards rise and tilt into place, one after another, as the grid arrives.
          gsap.from(cards, {
            opacity: 0,
            y: 70,
            scale: 0.94,
            rotateX: 8,
            transformPerspective: 900,
            transformOrigin: "50% 100%",
            duration: 1.3,
            ease: EASE,
            stagger: 0.12,
            scrollTrigger: { trigger: bento, start: "top 85%", once: true },
            clearProps: "transform",
          });

          // The gradient edge on the group card draws itself in.
          const edge = bento.querySelector<HTMLElement>(".about-card-group");
          if (edge) {
            gsap.fromTo(
              edge,
              { "--edge-scale": 0 },
              { "--edge-scale": 1, duration: 1.2, ease: EASE, scrollTrigger: { trigger: edge, start: "top 85%", once: true } },
            );
          }

          // 15+ counts up when the leader card comes into view.
          const stat = bento.querySelector<HTMLElement>(".about-stat bdi");
          if (stat) {
            stat.textContent = "0+";
            const counter = { value: 0 };
            gsap.to(counter, {
              value: 15,
              duration: 1.6,
              ease: "power3.out",
              scrollTrigger: { trigger: stat, start: "top 85%", once: true },
              onUpdate: () => { stat.textContent = `${Math.round(counter.value)}+`; },
            });
          }
        }

        const aboutClosing = root.querySelector<HTMLElement>(".about-closing");
        if (aboutClosing) {
          // The Q turns into place as the closing line scrolls up.
          gsap.fromTo(
            aboutClosing.querySelector(".about-closing-mark"),
            { rotate: -120, scale: 0.6, opacity: 0 },
            {
              rotate: 0,
              scale: 1,
              opacity: 1,
              ease: "none",
              scrollTrigger: { trigger: aboutClosing, start: "top bottom", end: "center center", scrub: 0.6 },
            },
          );
        }

        // מתייעצים עם QUANTUM: the dark side builds in, the thread draws, the form rises.
        const consult = root.querySelector<HTMLElement>(".consult");
        if (consult) {
          const intro = gsap.timeline({ defaults: { ease: EASE, duration: 1.2 }, delay: 0.05 });
          intro
            .from(consult.querySelectorAll(".consult-breadcrumb, .consult-kicker"), { opacity: 0, y: 22, stagger: 0.08 })
            .from(consult.querySelector("h1"), { opacity: 0, y: 40, duration: 1.4 }, "<0.1")
            .from(consult.querySelector(".consult-brand"), { opacity: 0, letterSpacing: "0.3em", duration: 1.6 }, "<0.2")
            .fromTo(consult.querySelector(".consult-steps"), { "--thread-scale": 0 }, { "--thread-scale": 1, duration: 1.4 }, "<0.3")
            .from(consult.querySelectorAll(".consult-steps li"), { opacity: 0, x: 30, stagger: 0.18 }, "<")
            .from(consult.querySelector(".consult-form-card"), { opacity: 0, y: 50, scale: 0.97, duration: 1.4 }, 0.35)
            .from(consult.querySelector(".consult-mark"), { opacity: 0, rotate: -90, scale: 0.6, duration: 1.4 }, 0.4)
            .from(consult.querySelectorAll(".consult-topics-title, .consult-topic"), { opacity: 0, y: 14, stagger: 0.04, duration: 0.9 }, 0.9)
            .from(consult.querySelectorAll(".consult-direct li"), { opacity: 0, y: 20, stagger: 0.08, duration: 1 }, 0.8);
        }

        // Reading progress in the brand gradient under the header.
        const progress = document.querySelector<HTMLElement>(".scroll-progress");
        if (progress) {
          gsap.fromTo(
            progress,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: { start: 0, end: "max", scrub: 0.3 },
            },
          );
        }

        // A keyboard user can land on content before it has scrolled in: show it at once.
        const revealOnFocus = (event: FocusEvent) => {
          const target = event.target as HTMLElement;
          const pending = revealTargets.filter((element) => element.contains(target));
          if (pending.length) gsap.to(pending, { opacity: 1, y: 0, clipPath: "none", duration: 0.2, overwrite: true });
        };
        root.addEventListener("focusin", revealOnFocus);

        ScrollTrigger.refresh();

        return () => {
          root.removeEventListener("focusin", revealOnFocus);
          gsap.ticker.remove(raf);
          lenis.destroy();
        };
      });

      return () => media.revert();
    },
    { scope: rootRef, dependencies: [pathname], revertOnUpdate: true },
  );

  return (
    <div className="scroll-reveal-root" ref={rootRef}>
      {children}
    </div>
  );
}
