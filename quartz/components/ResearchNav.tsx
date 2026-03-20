import { FullSlug, pathToRoot, resolveRelative } from "../util/path"
import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { classNames } from "../util/lang"

type NavItem = {
  label: string
  slug?: FullSlug
  match: (current: string) => boolean
}

type NavGroup = {
  label: string
  items: NavItem[]
}

const groups: NavGroup[] = [
  {
    label: "Research",
    items: [
      { label: "Home", match: (s) => s === "index" || s === "" },
      { label: "Challenge", slug: "challenge/index" as FullSlug, match: (s) => s.startsWith("challenge/") || s === "challenge" },
      { label: "Public history", slug: "challenge-history/index" as FullSlug, match: (s) => s.startsWith("challenge-history/") || s === "challenge-history" },
      { label: "Experiments", slug: "experiments/index" as FullSlug, match: (s) => s.startsWith("experiments/") || s === "experiments" },
      { label: "Lanes", slug: "lanes/index" as FullSlug, match: (s) => s.startsWith("lanes/") || s === "lanes" },
      { label: "Hypotheses", slug: "hypotheses/ledger" as FullSlug, match: (s) => s.startsWith("hypotheses/") || s === "hypotheses" },
      { label: "Frontiers", slug: "frontiers/index" as FullSlug, match: (s) => s.startsWith("frontiers/") || s === "frontiers" },
      { label: "Moonshots", slug: "moonshots" as FullSlug, match: (s) => s.startsWith("moonshots/") || s === "moonshots" },
      { label: "Ideas", slug: "ideas/index" as FullSlug, match: (s) => s.startsWith("ideas/") || s === "ideas" },
      { label: "Papers", slug: "papers/index" as FullSlug, match: (s) => s.startsWith("papers/") || s === "papers" },
    ],
  },
  {
    label: "Maintenance",
    items: [
      { label: "Atlas", slug: "atlas" as FullSlug, match: (s) => s === "atlas" },
      { label: "Map", slug: "graph" as FullSlug, match: (s) => s === "graph" },
      { label: "Meta", slug: "meta/index" as FullSlug, match: (s) => s.startsWith("meta/") || s === "meta" },
      { label: "Reports", slug: "reports/index" as FullSlug, match: (s) => s.startsWith("reports/") || s === "reports" },
    ],
  },
]

const ResearchNav: QuartzComponent = ({ fileData, displayClass }: QuartzComponentProps) => {
  const current = (fileData.slug ?? "index") as FullSlug
  const root = pathToRoot(current)

  return (
    <nav class={classNames(displayClass, "research-nav")} aria-label="Research navigation">
      {groups.map((group) => (
        <div class="research-nav-group">
          <div class="research-nav-label">{group.label}</div>
          <ul class="research-nav-list">
            {group.items.map((item) => {
              const href = item.slug ? resolveRelative(current, item.slug) : root
              const active = item.match(current)
              return (
                <li>
                  <a href={href} class={active ? "active" : undefined}>
                    <span>{item.label}</span>
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
      ))}
    </nav>
  )
}

ResearchNav.css = `
.research-nav {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.research-nav-group {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.research-nav-label {
  font-family: var(--bodyFont);
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--gray);
}

.research-nav-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
}

.research-nav-list a {
  display: flex;
  align-items: center;
  min-height: 2rem;
  padding: 0 0.2rem;
  border-bottom: 1px solid transparent;
  color: var(--darkgray);
  font-family: var(--bodyFont);
  font-size: 0.92rem;
  font-weight: 500;
  background: transparent;
}

.research-nav-list a:hover {
  color: var(--dark);
  border-color: var(--lightgray);
}

.research-nav-list a.active {
  color: var(--dark);
  border-color: var(--secondary);
}
`

export default (() => ResearchNav) satisfies QuartzComponentConstructor
