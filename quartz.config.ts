import { QuartzConfig } from "./quartz/cfg"
import * as Plugin from "./quartz/plugins"

const config: QuartzConfig = {
  configuration: {
    pageTitle: "Parameter Golf Research Garden",
    pageTitleSuffix: "",
    enableSPA: true,
    enablePopovers: true,
    analytics: null,
    locale: "en-US",
    baseUrl: "golf.agustif.com",
    ignorePatterns: ["private", "templates", ".obsidian"],
    defaultDateType: "modified",
    theme: {
      fontOrigin: "googleFonts",
      cdnCaching: true,
      typography: {
        title: "IBM Plex Sans Condensed",
        header: "IBM Plex Sans Condensed",
        body: "IBM Plex Sans",
        code: "IBM Plex Mono",
      },
      colors: {
        lightMode: {
          light: "#f3f0e6",
          lightgray: "#d8d2c1",
          gray: "#7d7767",
          darkgray: "#4d483c",
          dark: "#1d1b16",
          secondary: "#617a50",
          tertiary: "#8f7e4d",
          highlight: "rgba(97, 122, 80, 0.08)",
          textHighlight: "#d8cfaa88",
        },
        darkMode: {
          light: "#121410",
          lightgray: "#272d24",
          gray: "#88907f",
          darkgray: "#c6cdc1",
          dark: "#edf1e8",
          secondary: "#89a978",
          tertiary: "#b7a56c",
          highlight: "rgba(137, 169, 120, 0.10)",
          textHighlight: "#39412d88",
        },
      },
    },
  },
  plugins: {
    transformers: [
      Plugin.FrontMatter(),
      Plugin.CreatedModifiedDate({
        priority: ["frontmatter", "git", "filesystem"],
      }),
      Plugin.SyntaxHighlighting({
        theme: {
          light: "github-light",
          dark: "github-dark",
        },
        keepBackground: false,
      }),
      Plugin.ObsidianFlavoredMarkdown({
        enableInHtmlEmbed: false,
        enableCheckbox: true,
      }),
      Plugin.GitHubFlavoredMarkdown({
        enableSmartyPants: true,
        linkHeadings: true,
      }),
      Plugin.TableOfContents({
        maxDepth: 4,
        collapseByDefault: false,
      }),
      Plugin.CrawlLinks({
        markdownLinkResolution: "shortest",
        lazyLoad: true,
        openLinksInNewTab: true,
        externalLinkIcon: true,
      }),
      Plugin.Description({
        descriptionLength: 220,
      }),
      Plugin.Latex({ renderEngine: "katex" }),
      Plugin.Citations({
        bibliographyFile: "./content/citations.bib",
        linkCitations: true,
      }),
    ],
    filters: [Plugin.RemoveDrafts()],
    emitters: [
      Plugin.AliasRedirects(),
      Plugin.ComponentResources(),
      Plugin.ContentPage(),
      Plugin.FolderPage(),
      Plugin.TagPage(),
      Plugin.ContentIndex({
        enableSiteMap: true,
        enableRSS: true,
        rssLimit: 30,
      }),
      Plugin.Assets(),
      Plugin.Static(),
      Plugin.Favicon(),
      Plugin.NotFoundPage(),
      Plugin.CustomOgImages(),
    ],
  },
}

export default config
