import { TableOfContents } from "@/components/table-of-contents"
import { renderMailForwardingDocumentation } from "@/lib/render-mail-forwarding-documentation"

export default async function Page() {
  const content = await renderMailForwardingDocumentation()

  return (
    <main
      id="content"
      tabIndex={-1}
      className="docs-page bg-background outline-none"
    >
      <aside className="docs-toc-panel">
        <TableOfContents className="h-full" />
      </aside>
      <div className="docs-compact-toc">
        <TableOfContents />
      </div>
      <article id="article-content" className="docs-article">
        {content}
      </article>
    </main>
  )
}
