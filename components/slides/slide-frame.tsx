import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

export const TOTAL_SLIDES_LABEL = "TCC · Sistemas de Informação · IFC Araquari"

type SlideFrameProps = {
  children: ReactNode
  index: number
  total: number
  kicker?: string
  variant?: "light" | "dark"
  hideChrome?: boolean
  className?: string
}

/**
 * Fixed 1280x720 academic slide canvas with running header + footer.
 * Rendered at native resolution so exports stay crisp.
 */
export function SlideFrame({
  children,
  index,
  total,
  kicker,
  variant = "light",
  hideChrome = false,
  className,
}: SlideFrameProps) {
  const dark = variant === "dark"
  return (
    <div
      className={cn(
        "relative flex h-[720px] w-[1280px] flex-col overflow-hidden",
        dark ? "bg-primary text-primary-foreground" : "bg-background text-foreground",
        className,
      )}
    >
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute left-0 top-0 h-full w-2",
          dark ? "bg-accent" : "bg-primary",
        )}
      />

      {!hideChrome && (
        <header className="relative flex items-center justify-between border-b border-border px-16 pt-9 pb-5">
          <div className="flex items-center gap-3">
            <span
              className={cn(
                "h-2.5 w-2.5 rounded-full",
                dark ? "bg-accent" : "bg-primary",
              )}
            />
            <span
              className={cn(
                "font-mono text-[13px] uppercase tracking-[0.18em]",
                dark ? "text-primary-foreground/65" : "text-muted-foreground",
              )}
            >
              {kicker ?? TOTAL_SLIDES_LABEL}
            </span>
          </div>
          <span
            className={cn(
              "font-mono text-[13px] tracking-[0.1em]",
              dark ? "text-primary-foreground/55" : "text-muted-foreground",
            )}
          >
            {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
        </header>
      )}

      <div className="relative flex flex-1 flex-col px-16 py-8">{children}</div>

      {!hideChrome && (
        <footer className="relative flex items-center justify-between border-t border-border px-16 py-5">
          <span
            className={cn(
              "font-mono text-[11px] uppercase tracking-[0.2em]",
              dark ? "text-primary-foreground/45" : "text-muted-foreground/80",
            )}
          >
            Gabriel Lopes Pereira
          </span>
          <span
            className={cn(
              "font-mono text-[11px] uppercase tracking-[0.2em]",
              dark ? "text-primary-foreground/45" : "text-muted-foreground/80",
            )}
          >
            Abril de 2026
          </span>
        </footer>
      )}
    </div>
  )
}

/** Section eyebrow used inside content slides */
export function SectionLabel({
  children,
  dark,
}: {
  children: ReactNode
  dark?: boolean
}) {
  return (
    <div className="flex items-center gap-3">
      <span className="h-px w-8 bg-accent" />
      <span
        className={cn(
          "font-mono text-xs uppercase tracking-[0.22em]",
          dark ? "text-accent" : "text-accent-foreground",
        )}
      >
        {children}
      </span>
    </div>
  )
}
