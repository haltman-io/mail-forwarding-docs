import type { ComponentPropsWithoutRef, ReactNode } from "react"
import type { MDXComponents } from "mdx/types"

import { CodeBlock } from "@/components/code-block"
import { HeadingAnchor } from "@/components/heading-anchor"
import { cn } from "@/lib/utils"

function getTextContent(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") {
    return String(node)
  }

  if (Array.isArray(node)) {
    return node.map(getTextContent).join("")
  }

  return ""
}

function slugify(node: ReactNode) {
  return getTextContent(node)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
}

function getHeadingData(children: ReactNode, id?: string) {
  const label = getTextContent(children).trim() || "Section"
  const headingId = (id ?? slugify(label)) || "section"

  return { headingId, label }
}

export const mdxComponents: MDXComponents = {
  h1: ({
    className,
    children,
    id,
    ...props
  }: ComponentPropsWithoutRef<"h1">) => {
    const { headingId, label } = getHeadingData(children, id)

    return (
      <HeadingAnchor
        as="h1"
        id={headingId}
        label={label}
        className={cn(
          "relative mt-4 mb-8 border-b border-border/30 pb-6 font-sans text-4xl font-extrabold tracking-tight text-balance text-foreground after:absolute after:bottom-[-1px] after:left-0 after:h-[2px] after:w-16 after:bg-gradient-to-r after:from-primary after:to-primary/20 sm:text-5xl",
          className
        )}
        {...props}
      >
        {children}
      </HeadingAnchor>
    )
  },
  h2: ({
    className,
    children,
    id,
    ...props
  }: ComponentPropsWithoutRef<"h2">) => {
    const { headingId, label } = getHeadingData(children, id)

    return (
      <HeadingAnchor
        as="h2"
        id={headingId}
        label={label}
        className={cn(
          "mt-14 mb-5 flex scroll-mt-28 items-center gap-2 border-b border-border/20 pb-2 font-sans text-2xl font-bold tracking-tight text-foreground",
          className
        )}
        {...props}
      >
        {children}
      </HeadingAnchor>
    )
  },
  h3: ({
    className,
    children,
    id,
    ...props
  }: ComponentPropsWithoutRef<"h3">) => {
    const { headingId, label } = getHeadingData(children, id)

    return (
      <HeadingAnchor
        as="h3"
        id={headingId}
        label={label}
        className={cn(
          "mt-10 mb-4 flex items-center gap-1.5 font-sans text-lg font-semibold tracking-tight text-foreground/90",
          className
        )}
        {...props}
      >
        {children}
      </HeadingAnchor>
    )
  },
  p: ({ className, ...props }: ComponentPropsWithoutRef<"p">) => (
    <p
      className={cn(
        "my-4 font-sans text-sm leading-7 tracking-normal text-foreground/90",
        className
      )}
      {...props}
    />
  ),
  a: ({ className, ...props }: ComponentPropsWithoutRef<"a">) => (
    <a
      className={cn(
        "rounded-[var(--radius-sm)] px-1 py-0.5 font-semibold text-primary underline decoration-primary/30 underline-offset-4 transition-all duration-200 hover:bg-primary/10 hover:decoration-primary",
        className
      )}
      {...props}
    />
  ),
  ul: ({ className, ...props }: ComponentPropsWithoutRef<"ul">) => (
    <ul
      className={cn(
        "my-5 flex list-disc flex-col gap-2 pl-6 font-sans text-sm marker:text-primary/70",
        className
      )}
      {...props}
    />
  ),
  ol: ({ className, ...props }: ComponentPropsWithoutRef<"ol">) => (
    <ol
      className={cn(
        "my-5 flex list-decimal flex-col gap-2 pl-6 font-sans text-sm marker:text-primary/70",
        className
      )}
      {...props}
    />
  ),
  li: ({ className, ...props }: ComponentPropsWithoutRef<"li">) => (
    <li className={cn("pl-1 leading-6", className)} {...props} />
  ),
  blockquote: ({
    className,
    ...props
  }: ComponentPropsWithoutRef<"blockquote">) => (
    <blockquote
      className={cn(
        "my-6 border-l-3 border-primary/70 bg-muted/10 rounded-r-[var(--radius-sm)] px-4 py-3 font-sans text-sm text-muted-foreground/90 leading-7 italic",
        className
      )}
      {...props}
    />
  ),
  code: ({ className, ...props }: ComponentPropsWithoutRef<"code">) => {
    const isCodeBlock = className?.includes("language-")

    return (
      <code
        className={cn(
          isCodeBlock
            ? "font-mono text-[11px] tracking-tight"
            : "rounded-[var(--radius-sm)] border border-border/20 bg-muted/30 px-1.5 py-0.5 font-mono text-[11.5px] tracking-tight text-primary/95 dark:text-primary/80 select-all",
          className
        )}
        {...props}
      />
    )
  },
  pre: CodeBlock,
  table: ({ className, ...props }: ComponentPropsWithoutRef<"table">) => (
    <div className="my-6 overflow-hidden rounded-[var(--radius-md)] border border-border/30 bg-card/35 shadow-sm backdrop-blur-sm">
      <table
        className={cn(
          "w-full border-collapse text-left font-sans text-xs leading-6",
          className
        )}
        {...props}
      />
    </div>
  ),
  thead: ({ className, ...props }: ComponentPropsWithoutRef<"thead">) => (
    <thead
      className={cn(
        "border-b border-border/30 bg-muted/40 font-mono text-[10px] tracking-wider text-muted-foreground/80 uppercase",
        className
      )}
      {...props}
    />
  ),
  tbody: ({ className, ...props }: ComponentPropsWithoutRef<"tbody">) => (
    <tbody className={cn("divide-y divide-border/10", className)} {...props} />
  ),
  tr: ({ className, ...props }: ComponentPropsWithoutRef<"tr">) => (
    <tr
      className={cn(
        "border-border/20 transition-colors duration-150 hover:bg-primary/5",
        className
      )}
      {...props}
    />
  ),
  th: ({ className, ...props }: ComponentPropsWithoutRef<"th">) => (
    <th
      className={cn(
        "border-r border-border/30 px-4 py-2.5 font-bold last:border-r-0",
        className
      )}
      {...props}
    />
  ),
  td: ({ className, ...props }: ComponentPropsWithoutRef<"td">) => (
    <td
      className={cn(
        "border-r border-border/10 px-4 py-2.5 align-top text-foreground/85 last:border-r-0",
        className
      )}
      {...props}
    />
  ),
  del: ({ className, ...props }: ComponentPropsWithoutRef<"del">) => (
    <del className={cn("text-muted-foreground", className)} {...props} />
  ),
  hr: ({ className, ...props }: ComponentPropsWithoutRef<"hr">) => (
    <hr
      className={cn("my-10 border-t border-border/20", className)}
      {...props}
    />
  ),
  input: ({
    className,
    readOnly,
    type,
    ...props
  }: ComponentPropsWithoutRef<"input">) => (
    <input
      type={type}
      readOnly={type === "checkbox" ? true : readOnly}
      className={cn(
        type === "checkbox"
          ? "mr-2 size-3.5 translate-y-px rounded-[var(--radius-sm)] border border-primary/40 accent-primary cursor-pointer"
          : "rounded-[var(--radius-sm)] border border-border/30 bg-background/50 px-2 py-1.5 font-mono text-xs transition-all focus:border-primary/40 focus:ring-1 focus:ring-primary/20",
        className
      )}
      {...props}
    />
  ),
}

export function useMDXComponents(): MDXComponents {
  return mdxComponents
}
