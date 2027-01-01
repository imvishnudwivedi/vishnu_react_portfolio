import type { Metadata } from "next";
import { certifications, education, experience, profile, skills, work } from "@/data/profile";

export const metadata: Metadata = { title: `Resume | ${profile.name}`, robots: { index: false } };

const h2 = "mt-6 border-b border-line pb-1 text-lg font-bold";

// Short web version of the resume. public/resume.pdf is a separate file; see README.
export default function Resume() {
  return (
    <main className="mx-auto max-w-[800px] px-5 py-10 text-[14px] leading-normal print:max-w-none print:p-0 print:text-[10.5pt]">
      <h1 className="text-3xl font-extrabold">{profile.name}</h1>
      <p className="mt-1 text-lg font-semibold text-accent">{profile.role}</p>
      <p className="mt-1 text-soft">
        {profile.location} | <a href={`mailto:${profile.email}`}>{profile.email}</a> | <a href={profile.links[0].href}>linkedin.com/in/imvishnudwivedi</a>
      </p>
      <p className="mt-4">{profile.intro}</p>
      <h2 className={h2}>Experience</h2>
      {experience.map((e) => (
        <section key={e.company} className="mt-3 break-inside-avoid">
          <h3 className="flex flex-wrap justify-between gap-x-4 font-bold leading-normal tracking-normal"><span>{e.role}, {e.company}</span><span className="font-normal">{e.period}</span></h3>
          {e.note && <p className="text-soft">{e.note}</p>}
          <ul className="list-disc pl-5">{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
        </section>
      ))}
      <h2 className={h2}>Selected projects</h2>
      {work.map((w) => (
        <section key={w.title} className="mt-3 break-inside-avoid">
          <h3 className="font-bold leading-normal tracking-normal">{w.title}</h3>
          <p>{w.text}{w.result && ` ${w.result}.`}</p>
          <p className="text-soft">{w.stack.join(", ")}</p>
        </section>
      ))}
      <h2 className={h2}>Skills</h2>
      {skills.map((s) => <p key={s.group} className="mt-1.5 break-inside-avoid"><strong>{s.group}:</strong> {s.items.join(", ")}</p>)}
      <div className="break-inside-avoid">
        <h2 className={h2}>Certifications</h2>
        <ul className="mt-2 list-disc pl-5">{certifications.map((c) => <li key={c.name}>{c.name}</li>)}</ul>
      </div>
      <div className="break-inside-avoid">
        <h2 className={h2}>Education</h2>
        {education.map((e) => <p key={e.degree} className="mt-1.5"><strong>{e.degree}</strong>, {e.school}, {e.period}{e.note && `. ${e.note}`}</p>)}
      </div>
    </main>
  );
}
