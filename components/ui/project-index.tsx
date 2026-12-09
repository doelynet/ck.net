"use client"

import { useMemo, useState } from "react"
import { ArrowUpRight, Search, X } from "lucide-react"
import type { ChrisFilm } from "./chris-hero"

type ProjectIndexProps = { projects: ChrisFilm[] }

const labels: Record<ChrisFilm["category"], string> = {
  commercial: "Commercial",
  feature: "Feature film",
  series: "Series",
}

export default function ProjectIndex({ projects }: ProjectIndexProps) {
  const [query, setQuery] = useState("")
  const [selected, setSelected] = useState(projects[0]?.title ?? "")
  const filtered = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase()
    return [...projects]
      .sort((a, b) => a.order - b.order)
      .filter((project) => !normalized || `${project.title} ${project.client ?? ""} ${project.category}`.toLocaleLowerCase().includes(normalized))
  }, [projects, query])
  const activeProject = filtered.find((project) => project.title === selected) ?? filtered[0]
  const activeThumbnail = activeProject?.thumbnail && activeProject.thumbnail !== "/images/placeholder.svg"
    ? activeProject.thumbnail
    : undefined

  return (
    <section className="ck-projects" id="work" aria-labelledby="ck-projects-title">
      <div className="ck-projects-shell">
        <header className="ck-projects-heading">
          <div>
            <p className="ck-projects-kicker">Selected work · East Africa & beyond</p>
            <h2 id="ck-projects-title">Stories made together.</h2>
          </div>
          <p className="ck-projects-total"><strong>{filtered.length.toString().padStart(2, "0")}</strong> projects</p>
        </header>

        <div className="ck-projects-layout">
          <div className="ck-projects-list-column">
            <label className="ck-projects-search">
              <Search size={17} aria-hidden="true" />
              <span className="sr-only">Search projects</span>
              <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search the work" />
              {query && <button type="button" aria-label="Clear project search" onClick={() => setQuery("")}><X size={15} aria-hidden="true" /></button>}
            </label>
            <ul className="ck-projects-list" aria-label="Projects">
              {filtered.map((project) => {
                const isSelected = activeProject?.title === project.title
                const hasArtwork = Boolean(project.thumbnail && project.thumbnail !== "/images/placeholder.svg")
                return (
                  <li key={project.title}>
                    <button className="ck-project-row" type="button" aria-pressed={isSelected} onClick={() => setSelected(project.title)}>
                      <span className="ck-project-row-art" aria-hidden="true">
                        {hasArtwork ? <img src={project.thumbnail} alt="" /> : <span>{project.title.slice(0, 1)}</span>}
                      </span>
                      <span className="ck-project-row-copy"><strong>{project.title}</strong><span>{labels[project.category]}{project.year ? ` · ${project.year}` : ""}</span></span>
                      <ArrowUpRight className="ck-project-row-arrow" size={17} aria-hidden="true" />
                    </button>
                  </li>
                )
              })}
            </ul>
            {filtered.length === 0 && <p className="ck-projects-empty">No projects match “{query}”. Try another name.</p>}
          </div>

          <aside className="ck-project-feature" aria-live="polite" aria-label={activeProject ? `${activeProject.title} project` : "Project details"}>
            <div className="ck-project-feature-art">
              {activeThumbnail ? (
                <img src={activeThumbnail} alt={`${activeProject?.client ?? activeProject?.title} logo`} />
              ) : activeProject ? (
                <div className="ck-project-feature-type"><span>{labels[activeProject.category]}</span><strong>{activeProject.title}</strong><small>Artwork ready to add</small></div>
              ) : (
                <p>Choose a project to explore.</p>
              )}
            </div>
            {activeProject && <div className="ck-project-feature-caption"><span>{activeProject.client ?? activeProject.title}</span><span>{activeProject.year ?? "Selected project"}</span></div>}
          </aside>
        </div>
      </div>
    </section>
  )
}
