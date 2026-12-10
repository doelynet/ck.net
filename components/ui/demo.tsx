import ChrisHero, { type ChrisFilm } from "./chris-hero"
import ProjectIndex from "./project-index"
import { cms } from "@/lib/cms"

export default async function Demo() {
  const entries = await cms.getEntries("projects")
  console.log("[v0] projects count:", entries.length)
  const films: ChrisFilm[] = entries
    .map(({ data }) => ({
      title: data.title,
      category: data.category,
      client: data.client ?? data.title,
      description: data.description,
      year: data.year,
      role: data.role,
      region: data.region,
      thumbnail: data.thumbnail ?? "",
      featured: data.featured,
      order: data.order,
      links: data.links,
    }))
    .sort((a, b) => a.order - b.order)

  return <>
    <ChrisHero
      brand={{ name: "CK", href: "/" }}
      navLinks={{ left: [{ label: "Home", href: "/", active: true }, { label: "About", href: "#about" }], right: [{ label: "Work", href: "#work" }, { label: "Resume", href: "/res/resume.pdf" }] }}
      navCta={{ label: "Contact", href: "#work" }}
      navStatus={{ label: "Available for", detail: "select projects" }}
      name={{ first: "Chris", last: "Kimunya" }}
      intro={{
        roles: ["Film Maker"],
        headline: ["From first call sheet", "to final wrap, I keep", "the story on schedule."],
        description: "I work across commercials, television series and international features, keeping sets calm and stories on track.",
      }}
      portrait={{ src: "/images/landing-removebg-preview.png", alt: "Chris Kimunya seated on set", width: 433, height: 576 }}
      socialLinks={[]}
      films={films}
    />
    <ProjectIndex projects={films} />
  </>
}
