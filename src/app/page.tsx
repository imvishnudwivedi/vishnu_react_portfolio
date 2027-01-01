import Image from "next/image";
import { Contact } from "@/components/Contact";
import { Header } from "@/components/Header";
import { PaymentDemo } from "@/components/PaymentDemo";
import { TriageDemo } from "@/components/TriageDemo";
import { Websites } from "@/components/Websites";
import { certifications, education, experience, facts, profile, skills, work } from "@/data/profile";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const h2 = "text-3xl font-bold md:text-[44px]";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  sameAs: profile.links.map((l) => l.href),
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-bg focus:p-3">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <section id="top" className="grid lg:min-h-[calc(100svh-64px)] lg:grid-cols-2">
          <div className="flex flex-col justify-center px-[18px] py-12 sm:px-10 lg:py-16 lg:pl-[max(4vw,calc(100%-572px))] lg:pr-14">
            <h1 className="text-[40px] font-extrabold sm:text-[52px] xl:text-[64px]">{profile.name}</h1>
            <p className="mt-5 text-xl font-semibold text-accent sm:text-2xl">{profile.role}</p>
            <p className="mt-5 max-w-[54ch] text-lg text-soft">{profile.intro}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#work" className="inline-flex min-h-12 items-center rounded-md bg-ink px-6 font-bold text-bg hover:opacity-90">See my work</a>
              <a href="#contact" className="inline-flex min-h-12 items-center rounded-md border border-ink px-6 font-bold hover:bg-panel">Contact me</a>
              <a href={`${base}/resume.pdf`} className="inline-flex min-h-12 items-center px-3 font-bold underline decoration-accent decoration-2 underline-offset-4 hover:text-accent">Resume (PDF)</a>
            </div>
            <p className="mt-8 text-soft">{profile.location}</p>
          </div>
          <div className="relative aspect-square lg:aspect-auto">
            <Image
              src={`${base}/vishnu.webp`}
              alt={`Portrait of ${profile.name}`}
              fill
              preload
              className="object-cover object-top"
            />
          </div>
        </section>

        <section aria-label="Key figures" className="bg-panel">
          <dl className="wrap grid grid-cols-2 gap-x-6 gap-y-9 py-12 lg:grid-cols-4">
            {facts.map((f) => (
              <div key={f.label} className="flex flex-col-reverse justify-end">
                <dt className="mt-2 max-w-[24ch] text-base leading-snug text-soft">{f.label}</dt>
                <dd className="text-3xl font-extrabold tracking-tight md:text-5xl">{f.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="work" className="wrap py-16 md:py-24">
          <h2 className={h2}>Banking and AI systems</h2>
          <div className="mt-10">
            {work.map((w) => (
              <article key={w.title} className="grid gap-4 border-t border-line py-9 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
                <div>
                  <h3 className="text-2xl font-bold md:text-[28px]">{w.title}</h3>
                  <p className="mt-2 text-soft">{w.area}</p>
                </div>
                <div>
                  <p className="max-w-[66ch]">{w.text}</p>
                  {w.problem && (
                    <dl className="mt-5 grid max-w-[66ch] gap-x-6 gap-y-1 sm:grid-cols-[92px_minmax(0,1fr)] sm:gap-y-4">
                      <dt className="font-bold">Problem</dt>
                      <dd className="mb-3 text-soft sm:mb-0">{w.problem}</dd>
                      <dt className="font-bold">Approach</dt>
                      <dd className="mb-3 text-soft sm:mb-0">{w.approach}</dd>
                      <dt className="font-bold">My part</dt>
                      <dd className="text-soft">{w.part}</dd>
                    </dl>
                  )}
                  {w.result && <p className="mt-3 text-lg font-bold text-accent">{w.result}</p>}
                  <ul className="mt-5 flex flex-wrap gap-2 text-[15px]" aria-label="Technologies">
                    {w.stack.map((s) => <li key={s} className="rounded bg-panel px-3 py-1">{s}</li>)}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <PaymentDemo />
        <TriageDemo />

        <section id="experience" className="wrap py-16 md:py-24">
          <h2 className={h2}>Experience</h2>
          <ol className="mt-10">
            {experience.map((e) => (
              <li key={e.company} className="grid gap-3 border-t border-line py-8 md:grid-cols-[200px_minmax(0,1fr)] md:gap-10">
                <p className="font-semibold text-soft">{e.period}</p>
                <div>
                  <h3 className="text-xl font-bold md:text-2xl">{e.role}, {e.company}</h3>
                  {e.note && <p className="mt-1 text-soft">{e.note}</p>}
                  <ul className={`mt-3 max-w-[70ch] space-y-1.5 ${e.points.length > 1 ? "list-disc pl-5 marker:text-accent" : ""}`}>
                    {e.points.map((p) => <li key={p}>{p}</li>)}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="skills" className="bg-panel">
          <div className="wrap py-16 md:py-24">
            <h2 className={h2}>Skills</h2>
            <div className="mt-10 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {skills.map((s) => (
                <div key={s.group}>
                  <h3 className="text-xl font-bold">{s.group}</h3>
                  <p className="mt-3 text-soft">{s.items.join(", ")}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="credentials" className="wrap grid gap-14 py-16 md:py-24 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className={h2}>Certifications</h2>
            <ul className="mt-8">
              {certifications.map((c) => (
                <li key={c.name} className="border-t border-line py-4 font-semibold">
                  {c.href ? <a href={c.href} target="_blank" rel="noopener noreferrer" className="underline decoration-accent decoration-2 underline-offset-4">{c.name}</a> : c.name}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className={h2}>Education</h2>
            <ul className="mt-8">
              {education.slice(0, 1).map((e) => (
                <li key={e.degree} className="border-t border-line py-4">
                  <h3 className="text-lg font-semibold">{e.degree}</h3>
                  <p className="mt-1 text-soft">{e.school}, {e.period}{e.note && `. ${e.note}`}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="websites" className="border-t border-line">
          <div className="wrap py-16 md:py-24">
            <h2 className={h2}>Websites from my earlier work</h2>
            <p className="mt-5 max-w-[62ch] text-soft">
              Screenshots of business, education and retail sites. Underlined names are still online.
            </p>
            <Websites />
          </div>
        </section>

        <section id="contact" className="bg-panel">
          <div className="wrap py-16 md:py-24"><Contact /></div>
        </section>
      </main>
      <footer className="bg-deep text-white">
        <div className="wrap flex flex-wrap justify-between gap-4 py-8">
          <p>{profile.name}</p>
          <a href="#top" className="font-semibold underline underline-offset-4">Back to top</a>
        </div>
      </footer>
    </>
  );
}
