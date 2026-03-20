import { PageLayout, SharedLayout } from "./quartz/cfg"
import * as Component from "./quartz/components"

export const sharedPageComponents: SharedLayout = {
  head: Component.Head(),
  header: [],
  afterBody: [],
  footer: Component.Footer({
    links: {
      "Challenge Repo": "https://github.com/openai/parameter-golf",
      "Research Harness": "https://github.com/mariozechner/parameter-golf",
      "Site Source": "https://github.com/agustif/parameter-golf-research-garden",
    },
  }),
}

export const defaultContentPageLayout: PageLayout = {
  beforeBody: [
    Component.ConditionalRender({
      component: Component.Breadcrumbs(),
      condition: (page) => page.fileData.slug !== "index",
    }),
    Component.ArticleTitle(),
    Component.ContentMeta(),
    Component.TagList(),
  ],
  left: [
    Component.PageTitle(),
    Component.ResearchNav(),
    Component.MobileOnly(Component.Spacer()),
    Component.Flex({
      components: [
        {
          Component: Component.Search(),
          grow: true,
        },
        { Component: Component.Darkmode() },
        { Component: Component.ReaderMode() },
      ],
      gap: "0.5rem",
    }),
    Component.Explorer({
      title: "Section Tree",
      folderDefaultState: "collapsed",
    }),
  ],
  right: [
    Component.Graph({
      localGraph: {
        depth: 2,
        enableRadial: true,
      },
      globalGraph: {
        depth: -1,
        enableRadial: true,
      },
    }),
    Component.DesktopOnly(Component.TableOfContents()),
    Component.Backlinks(),
    Component.RecentNotes({
      limit: 8,
    }),
  ],
}

export const defaultListPageLayout: PageLayout = {
  beforeBody: [Component.Breadcrumbs(), Component.ArticleTitle(), Component.ContentMeta()],
  left: [
    Component.PageTitle(),
    Component.ResearchNav(),
    Component.MobileOnly(Component.Spacer()),
    Component.Flex({
      components: [
        {
          Component: Component.Search(),
          grow: true,
        },
        { Component: Component.Darkmode() },
        { Component: Component.ReaderMode() },
      ],
      gap: "0.5rem",
    }),
    Component.Explorer({
      title: "Section Tree",
      folderDefaultState: "collapsed",
    }),
  ],
  right: [Component.Graph()],
}
