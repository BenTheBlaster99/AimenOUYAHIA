"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  SiDocker,
  SiGit,
  SiGithub,
  SiGitlab,
  SiLaravel,
  SiLinkedin,
  SiLinux,
  SiMysql,
  SiNextdotjs,
  SiNginx,
  SiNodedotjs,
  SiPostgresql,
  SiReact,
  SiSupabase,
  SiVuedotjs,
  SiWhatsapp,
} from "react-icons/si";
import { FiMail } from "react-icons/fi";
import { LanguageSwitcher } from "@/components/language-switcher";
import { useI18n } from "@/components/language-provider";
import { interpolate } from "@/lib/i18n";

function NavIcon({ name }: { name: string }) {
  const icons: Record<string, React.ReactNode> = {
    home: <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>,
    work: <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path>,
    projects: <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>,
    stack: <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path>,
    contact: <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>,
  };

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {icons[name]}
    </svg>
  );
}

const projectMeta = [
  {
    id: "dagger" as const,
    tags: ["Next.js", "Supabase", "PostgreSQL", "Telegram API", "Meta Pixel", "Vercel"],
    accent: "from-zinc-700/70 via-red-500/70 to-rose-400/70",
    badge: "border-rose-100 bg-rose-50 text-rose-800",
    gallery: [
      "/content/new%20dagger/Dropped%20Image.png",
      "/content/new%20dagger/Dropped%20Image%20(2).png",
      "/content/new%20dagger/Dropped%20Image%20(3).png",
      "/content/new%20dagger/Dropped%20Image%20(4).png",
    ],
    images: [
      "/content/new%20dagger/Dropped%20Image.png",
      "/content/new%20dagger/Dropped%20Image%20(2).png",
      "/content/new%20dagger/Dropped%20Image%20(3).png",
      "/content/new%20dagger/Dropped%20Image%20(4).png",
    ],
  },
  {
    id: "ibh" as const,
    tags: ["WordPress", "ACF", "Custom PHP", "Astra / Elementor"],
    accent: "from-teal-800/70 via-orange-500/70 to-amber-400/70",
    badge: "border-orange-100 bg-orange-50 text-orange-800",
    gallery: [
      "/content/ibh/Dropped%20Image.png",
      "/content/ibh/Dropped%20Image%20(2).png",
      "/content/ibh/Dropped%20Image%20(3).png",
      "/content/ibh/Dropped%20Image%20(4).png",
      "/content/ibh/Dropped%20Image%20(5).png",
    ],
    images: [
      "/content/ibh/Dropped%20Image.png",
      "/content/ibh/Dropped%20Image%20(2).png",
      "/content/ibh/Dropped%20Image%20(3).png",
      "/content/ibh/Dropped%20Image%20(5).png",
    ],
  },
  {
    id: "byteflow" as const,
    tags: ["React.js", "Nginx", "Docker", "CI/CD"],
    accent: "from-emerald-400/70 via-teal-400/70 to-cyan-400/70",
    badge: "border-emerald-100 bg-emerald-50 text-emerald-700",
    gallery: [
      "/content/ByteFlow%20-%20landing%20pages/0.png",
      "/content/ByteFlow%20-%20landing%20pages/1.png",
      "/content/ByteFlow%20-%20landing%20pages/2.png",
      "/content/ByteFlow%20-%20landing%20pages/3.png",
      "/content/ByteFlow%20-%20landing%20pages/5.png",
      "/content/ByteFlow%20-%20landing%20pages/8.png",
      "/content/ByteFlow%20-%20landing%20pages/9.png",
    ],
    images: [
      "/content/ByteFlow%20-%20landing%20pages/0.png",
      "/content/ByteFlow%20-%20landing%20pages/2.png",
      "/content/ByteFlow%20-%20landing%20pages/5.png",
      "/content/ByteFlow%20-%20landing%20pages/8.png",
    ],
  },
  {
    id: "gogift" as const,
    tags: ["Vue.js", "Capacitor", "Laravel", "Filament", "MySQL"],
    accent: "from-violet-400/70 via-fuchsia-400/70 to-rose-400/70",
    badge: "border-violet-100 bg-violet-50 text-violet-700",
    gallery: [
      "/content/GoGift/3.png",
      "/content/GoGift/4.png",
      "/content/GoGift/5.png",
      "/content/GoGift/6.png",
    ],
    images: ["/content/GoGift/3.png", "/content/GoGift/4.png"],
  },
];

export default function Home() {
  const { t } = useI18n();
  const email = "aimen.ouyahia.dev2@outlook.com";
  const emailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=${encodeURIComponent(
    t.contact.emailSubject
  )}&body=${encodeURIComponent(t.contact.emailBody)}`;
  const whatsappHref = `https://wa.me/213779816076?text=${encodeURIComponent(
    t.contact.whatsappBody
  )}`;
  const navItems = [
    { name: t.nav.overview, id: "#hero", icon: "home" },
    { name: t.nav.expertise, id: "#what-i-do", icon: "work" },
    { name: t.nav.projects, id: "#projects", icon: "projects" },
    { name: t.nav.stack, id: "#tech-stack", icon: "stack" },
    { name: t.nav.contact, id: "#contact", icon: "contact" },
  ];
  const socialLinks = [
    {
      label: "GitHub",
      href: "https://github.com/BenTheBlaster99",
      icon: SiGithub,
    },
    {
      label: "GitLab",
      href: "https://gitlab.com/BenTheBlaster99",
      icon: SiGitlab,
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/aimen-ouyahia-bb7003232/",
      icon: SiLinkedin,
    },
  ];
  const projects = projectMeta.map((meta) => {
    const copy = t.projects.items[meta.id];
    return {
      ...meta,
      ...copy,
      gallery: meta.gallery.map((src, index) => ({
        src,
        alt: copy.galleryAlts[index] ?? copy.title,
      })),
      images: meta.images.map((src) => {
        const galleryIndex = meta.gallery.indexOf(src);
        return {
          src,
          alt: copy.galleryAlts[galleryIndex] ?? copy.title,
        };
      }),
    };
  });
  const [activeGallery, setActiveGallery] = useState<{
    projectIndex: number;
    imageIndex: number;
  } | null>(null);
  const currentProject =
    activeGallery !== null ? projects[activeGallery.projectIndex] : null;
  const currentImage =
    currentProject && activeGallery
      ? currentProject.gallery[activeGallery.imageIndex]
      : null;
  const techStack = [
    { name: "Laravel", icon: SiLaravel, color: "#FF2D20" },
    { name: "Vue.js", icon: SiVuedotjs, color: "#42B883" },
    { name: "React", icon: SiReact, color: "#61DAFB" },
    { name: "Next.js", icon: SiNextdotjs, color: "#111111" },
    { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
    { name: "Supabase", icon: SiSupabase, color: "#3FCF8E" },
    { name: "MySQL", icon: SiMysql, color: "#4479A1" },
    { name: "PostgreSQL", icon: SiPostgresql, color: "#336791" },
    { name: "Docker", icon: SiDocker, color: "#2496ED" },
    { name: "Nginx", icon: SiNginx, color: "#009639" },
    { name: "Linux", icon: SiLinux, color: "#FCC624" },
    { name: "Git", icon: SiGit, color: "#F05032" },
  ];

  return (
    <div className="relative min-h-screen bg-white text-zinc-900 dark:bg-white dark:text-zinc-900 lg:flex lg:gap-10">
      <aside className="sticky top-8 hidden h-fit w-64 flex-col gap-8 self-start rounded-3xl border border-zinc-200 bg-white px-6 py-7 shadow-sm lg:flex">
        <div className="mb-10 flex flex-col gap-1">
          <h1 className="font-heading text-xl font-bold tracking-tight">Aimen Ouyahia</h1>
          <p className="text-xs font-medium text-zinc-500">{t.brand.role}</p>
        </div>

        <nav className="flex flex-1 flex-col gap-1">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.id}
              className="group flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-zinc-600 transition hover:bg-zinc-100 hover:text-zinc-900"
            >
              <span className="text-zinc-400 group-hover:text-zinc-800">
                <NavIcon name={item.icon} />
              </span>
              {item.name}
            </a>
          ))}
        </nav>

        <div className="flex flex-col gap-4 text-xs text-zinc-500">
          <LanguageSwitcher />
          <div className="h-px w-full bg-zinc-200" />
          <p>
            © 2025 Aimen Ouyahia.
            <br />
            {t.brand.location}
          </p>
          <div className="flex gap-3 text-zinc-600">
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="rounded-full border border-zinc-200 p-2 transition hover:border-zinc-300 hover:text-zinc-900"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </aside>

      <div className="sticky top-0 z-50 flex items-center justify-between gap-3 border-b border-zinc-200 bg-white/90 px-6 py-4 backdrop-blur-md lg:hidden">
        <span className="font-bold">Aimen Ouyahia</span>
        <div className="flex items-center gap-3">
          <LanguageSwitcher compact />
          <a href="#contact" className="text-sm font-medium text-zinc-600">
            {t.brand.hireMe}
          </a>
        </div>
      </div>

      <main className="flex-1 px-6 py-8 lg:px-10 lg:py-12">
        <div className="flex flex-col gap-20">
          <section
            id="hero"
            className="relative grid gap-12 rounded-3xl border border-zinc-200/70 bg-gradient-to-br from-white via-white to-amber-50/60 p-6 shadow-sm lg:grid-cols-2 lg:items-center lg:p-10"
          >
            <div className="flex flex-col gap-6">
              <div className="inline-flex w-fit items-center rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs font-medium text-zinc-600 shadow-sm">
                <span className="mr-2 h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
                {t.hero.available}
              </div>

              <h1 className="text-4xl font-semibold tracking-tight text-zinc-900 sm:text-5xl lg:text-6xl">
                {t.hero.titleStart} <br className="hidden sm:block" />
                <span className="text-zinc-400">{t.hero.titleAccent}</span>
              </h1>

              <p className="text-lg leading-relaxed text-zinc-600">{t.hero.body}</p>

              <div className="flex flex-wrap gap-4 pt-2">
                <a
                  href="#projects"
                  className="inline-flex items-center justify-center rounded-lg bg-zinc-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-zinc-700"
                >
                  {t.hero.viewWork}
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center rounded-lg border border-zinc-200 bg-white px-6 py-3 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50 hover:text-zinc-900"
                >
                  {t.hero.contact}
                </a>
              </div>
            </div>

            <div className="relative order-first lg:order-last lg:h-full">
              <div className="relative aspect-square w-full max-w-md overflow-hidden rounded-2xl bg-zinc-100 shadow-lg ring-1 ring-zinc-200/70 lg:ml-auto">
                <Image
                  src="/content/aymen.jpg"
                  alt={t.hero.photoAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 420px"
                  priority
                  className="object-cover"
                />
              </div>
            </div>
          </section>

          <section id="what-i-do" className="flex flex-col gap-8 scroll-mt-10">
            <div className="flex flex-col gap-1 border-b border-zinc-200 pb-4">
              <h2 className="text-2xl font-semibold tracking-tight">{t.expertise.title}</h2>
              <p className="text-zinc-500">{t.expertise.subtitle}</p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <div className="flex flex-col rounded-xl border border-zinc-200 bg-white p-6 shadow-sm transition hover:shadow-md">
                <div className="mb-4 h-10 w-10 rounded-lg bg-zinc-50 p-2 text-zinc-600">
                  <NavIcon name="stack" />
                </div>
                <h3 className="font-medium text-zinc-900">{t.expertise.appsTitle}</h3>
                <p className="mt-2 text-sm text-zinc-500">{t.expertise.appsBody}</p>
              </div>

              <div className="flex flex-col rounded-xl border border-zinc-200 bg-white p-6 shadow-sm transition hover:shadow-md">
                <div className="mb-4 h-10 w-10 rounded-lg bg-zinc-50 p-2 text-zinc-600">
                  <NavIcon name="projects" />
                </div>
                <h3 className="font-medium text-zinc-900">{t.expertise.fullStackTitle}</h3>
                <p className="mt-2 text-sm text-zinc-500">{t.expertise.fullStackBody}</p>
              </div>

              <div className="flex flex-col rounded-xl border border-zinc-200 bg-white p-6 shadow-sm transition hover:shadow-md md:col-span-2 lg:col-span-1">
                <div className="mb-4 h-10 w-10 rounded-lg bg-zinc-50 p-2 text-zinc-600">
                  <NavIcon name="work" />
                </div>
                <h3 className="font-medium text-zinc-900">{t.expertise.uiTitle}</h3>
                <p className="mt-2 text-sm text-zinc-500">{t.expertise.uiBody}</p>
              </div>
            </div>
          </section>

          <section
            id="trust"
            className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm lg:p-8"
          >
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h2 className="text-2xl font-semibold tracking-tight">{t.trust.title}</h2>
                <p className="text-zinc-500">{t.trust.subtitle}</p>
              </div>
              <div className="flex flex-wrap gap-3 text-xs font-medium">
                <span className="rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-blue-700">
                  {t.trust.turnaround}
                </span>
              </div>
            </div>
            <ul className="mt-6 grid gap-3 text-sm text-zinc-600 sm:grid-cols-3">
              <li className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                {t.trust.response}
              </li>
              <li className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-blue-400" />
                {t.trust.handoff}
              </li>
              <li className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-amber-400" />
                {t.trust.maintenance}
              </li>
            </ul>
          </section>

          <section id="projects" className="flex flex-col gap-8 scroll-mt-10">
            <div className="flex flex-col gap-1 border-b border-zinc-200 pb-4">
              <h2 className="text-2xl font-semibold tracking-tight">{t.projects.title}</h2>
              <p className="text-zinc-500">{t.projects.subtitle}</p>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              {projects.map((project, projectIndex) => (
                <article
                  key={project.id}
                  className="group relative flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white transition hover:-translate-y-1 hover:border-zinc-300 hover:shadow-xl"
                >
                  <div className={`h-1 w-full bg-gradient-to-r ${project.accent}`} />
                  <div className="p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-xl font-semibold tracking-tight text-zinc-900 sm:text-2xl">
                        {project.title}
                      </h3>
                      <span
                        className={`rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] ${project.badge}`}
                      >
                        {project.role}
                      </span>
                    </div>
                    <div className="mt-4 grid gap-4 text-sm text-zinc-600">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-500">
                          {t.projects.context}
                        </p>
                        <p className="mt-1 leading-relaxed">{project.context}</p>
                      </div>
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-500">
                          {t.projects.problem}
                        </p>
                        <ul className="mt-2 list-disc space-y-1.5 pl-4 leading-relaxed text-zinc-600">
                          {project.problem.map((item, index) => (
                            <li key={`${project.id}-problem-${index}`}>{item}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-500">
                          {t.projects.decisions}
                        </p>
                        <ul className="mt-2 list-disc space-y-1.5 pl-4 leading-relaxed text-zinc-600">
                          {project.decisions.map((item, index) => (
                            <li key={`${project.id}-decisions-${index}`}>{item}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-500">
                          {t.projects.impact}
                        </p>
                        <ul className="mt-2 list-disc space-y-1.5 pl-4 leading-relaxed text-zinc-600">
                          {project.impact.map((item, index) => (
                            <li key={`${project.id}-impact-${index}`}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className={`rounded-md border px-2.5 py-1 text-xs font-semibold ${project.badge}`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="mt-auto">
                    {project.images.length > 0 && (
                      <div className="grid gap-3 border-y border-zinc-100 bg-zinc-50/60 p-4 sm:grid-cols-2">
                        {project.images.map((image) => {
                          const galleryIndex = project.gallery.findIndex(
                            (item) => item.src === image.src
                          );

                          return (
                            <button
                              key={image.src}
                              type="button"
                              aria-label={interpolate(t.projects.openGallery, {
                                title: project.title,
                              })}
                              onClick={() =>
                                setActiveGallery({
                                  projectIndex,
                                  imageIndex: galleryIndex >= 0 ? galleryIndex : 0,
                                })
                              }
                              className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-zinc-100 bg-white transition hover:shadow-md"
                            >
                              <Image
                                src={image.src}
                                alt={image.alt}
                                fill
                                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                className="object-cover transition duration-300 group-hover:scale-[1.02]"
                              />
                            </button>
                          );
                        })}
                      </div>
                    )}
                    <div className="border-t border-zinc-100 bg-zinc-50 px-6 py-3 text-xs text-zinc-500">
                      <span className="font-semibold text-zinc-700">{t.projects.outcome}</span>{" "}
                      {project.outcome}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section id="tech-stack" className="flex flex-col gap-6 scroll-mt-10">
            <h2 className="text-xl font-semibold tracking-tight">{t.stack.title}</h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {techStack.map(({ name, icon: Icon, color }) => (
                <div
                  key={name}
                  className="flex items-center gap-3 rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm font-semibold text-zinc-700 shadow-sm transition hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-md"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50">
                    <Icon className="h-5 w-5" style={{ color }} />
                  </span>
                  {name}
                </div>
              ))}
            </div>
          </section>

          <section id="contact" className="mb-12 scroll-mt-10">
            <div className="flex flex-col items-center justify-center gap-8 rounded-3xl border border-zinc-200 bg-white px-6 py-16 text-center text-zinc-900 shadow-sm lg:px-12">
              <div>
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                  {t.contact.title}
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-zinc-600">{t.contact.body}</p>
              </div>
              <div className="grid w-full max-w-3xl gap-3 text-left sm:grid-cols-2">
                <a
                  href={emailHref}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-4 rounded-2xl border border-zinc-200 bg-white px-4 py-4 transition hover:border-zinc-300 hover:bg-zinc-50"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-zinc-900 text-white">
                    <FiMail className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">
                      {t.contact.emailLabel}
                    </p>
                    <p className="text-sm font-semibold text-zinc-900">{email}</p>
                  </div>
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-4 rounded-2xl border border-zinc-200 bg-white px-4 py-4 transition hover:border-zinc-300 hover:bg-zinc-50"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-400 text-zinc-900">
                    <SiWhatsapp className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">
                      {t.contact.whatsappLabel}
                    </p>
                    <p className="text-sm font-semibold text-zinc-900">+213 779 81 60 76</p>
                  </div>
                </a>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3">
                {socialLinks.map(({ label, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-600 transition hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-900"
                  >
                    <Icon className="h-4 w-4" />
                    {label}
                  </a>
                ))}
              </div>
            </div>
          </section>
        </div>
      </main>

      {currentProject && currentImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-900/70 p-4"
          onClick={() => setActiveGallery(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={interpolate(t.projects.openGallery, {
              title: currentProject.title,
            })}
            className="relative w-full max-w-5xl rounded-3xl bg-white p-4 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-2 pt-2">
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-zinc-400">
                  {t.projects.gallery}
                </p>
                <h3 className="text-lg font-semibold text-zinc-900">
                  {currentProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveGallery(null)}
                className="rounded-full border border-zinc-200 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500 transition hover:border-zinc-300 hover:text-zinc-900"
              >
                {t.projects.close}
              </button>
            </div>
            <div className="relative mt-4 h-[60vh] w-full overflow-hidden rounded-2xl bg-zinc-50">
              <Image
                src={currentImage.src}
                alt={currentImage.alt}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>
            <div className="mt-4 grid grid-cols-4 gap-2 sm:grid-cols-6">
              {currentProject.gallery.map((image, index) => (
                <button
                  key={image.src}
                  type="button"
                  onClick={() =>
                    setActiveGallery({
                      projectIndex: activeGallery?.projectIndex ?? 0,
                      imageIndex: index,
                    })
                  }
                  className={`relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-white transition ${
                    index === activeGallery?.imageIndex
                      ? "ring-2 ring-zinc-900"
                      : "ring-1 ring-zinc-200 hover:ring-zinc-300"
                  }`}
                  aria-label={interpolate(t.projects.viewImage, { alt: image.alt })}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(max-width: 640px) 50vw, 20vw"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
