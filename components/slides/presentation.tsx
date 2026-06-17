"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import {
  ChevronLeft,
  ChevronRight,
  Download,
  ImageDown,
  Loader2,
  LayoutGrid,
  Maximize,
  Minimize,
  X,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { slides } from "./slides-data"
import { SLIDE_W, SLIDE_H, exportSlidePng, exportDeckPdf } from "@/lib/export"

export function Presentation() {
  const [active, setActive] = useState(0)
  const [showGrid, setShowGrid] = useState(false)
  const [scale, setScale] = useState(1)
  const [busy, setBusy] = useState<null | string>(null)
  const [progress, setProgress] = useState<{ c: number; t: number } | null>(null)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [showControls, setShowControls] = useState(true)

  const rootRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const controlsTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  // Offscreen full-resolution render targets, one per slide, used for export.
  const exportRefs = useRef<(HTMLDivElement | null)[]>([])

  const total = slides.length

  const compute = useCallback(() => {
    const el = stageRef.current
    if (!el) return
    const { width, height } = el.getBoundingClientRect()
    setScale(Math.min(width / SLIDE_W, height / SLIDE_H))
  }, [])

  // Responsive scaling of the 1280x720 stage to fit the viewport.
  useEffect(() => {
    compute()
    window.addEventListener("resize", compute)
    return () => window.removeEventListener("resize", compute)
  }, [compute])

  // Recompute the scale whenever the chrome shows/hides (e.g. fullscreen).
  useEffect(() => {
    const id = requestAnimationFrame(() => requestAnimationFrame(compute))
    return () => cancelAnimationFrame(id)
  }, [isFullscreen, compute])

  const toggleFullscreen = useCallback(() => {
    const el = rootRef.current
    if (!el) return
    if (!document.fullscreenElement) {
      el.requestFullscreen?.().catch(() => {})
    } else {
      document.exitFullscreen?.().catch(() => {})
    }
  }, [])

  // Sync state with the browser fullscreen status (Esc, F11, etc.).
  useEffect(() => {
    const onChange = () => setIsFullscreen(!!document.fullscreenElement)
    document.addEventListener("fullscreenchange", onChange)
    return () => document.removeEventListener("fullscreenchange", onChange)
  }, [])

  const go = useCallback(
    (dir: number) => setActive((a) => Math.min(total - 1, Math.max(0, a + dir))),
    [total],
  )

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown") go(1)
      else if (e.key === "ArrowLeft" || e.key === "PageUp") go(-1)
      else if (e.key === "Home") setActive(0)
      else if (e.key === "End") setActive(total - 1)
      else if (e.key === "g") setShowGrid((s) => !s)
      else if (e.key === "f") toggleFullscreen()
      else if (e.key === "Escape") setShowGrid(false)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [go, total, toggleFullscreen])

  // Auto-hide navigation controls while presenting in fullscreen.
  const revealControls = useCallback(() => {
    setShowControls(true)
    if (controlsTimer.current) clearTimeout(controlsTimer.current)
    if (isFullscreen) {
      controlsTimer.current = setTimeout(() => setShowControls(false), 2500)
    }
  }, [isFullscreen])

  useEffect(() => {
    revealControls()
    return () => {
      if (controlsTimer.current) clearTimeout(controlsTimer.current)
    }
  }, [isFullscreen, active, revealControls])

  const waitFrame = () =>
    new Promise<void>((r) => requestAnimationFrame(() => requestAnimationFrame(() => r())))

  const handlePng = async () => {
    const node = exportRefs.current[active]?.firstElementChild as HTMLElement | undefined
    if (!node) return
    setBusy("png")
    try {
      await waitFrame()
      await exportSlidePng(node, active, 3)
    } finally {
      setBusy(null)
    }
  }

  const handlePdf = async () => {
    setBusy("pdf")
    setProgress({ c: 0, t: total })
    try {
      await exportDeckPdf(
        async (i) => {
          await waitFrame()
          return exportRefs.current[i]?.firstElementChild as HTMLElement
        },
        total,
        3,
        (c, t) => setProgress({ c, t }),
      )
    } finally {
      setBusy(null)
      setProgress(null)
    }
  }

  return (
    <div
      ref={rootRef}
      className={cn(
        "flex h-dvh flex-col",
        isFullscreen ? "bg-black" : "bg-secondary/30",
      )}
    >
      {/* Top bar */}
      <header
        className={cn(
          "flex items-center justify-between gap-4 border-b border-border bg-background px-5 py-3",
          isFullscreen && "hidden",
        )}
      >
        <div className="flex items-center gap-3">
          <span className="h-3 w-3 rounded-sm bg-accent" />
          <div className="leading-tight">
            <p className="text-sm font-semibold">Modelos Multimodais · Provas Manuscritas</p>
            <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-muted-foreground">
              Apresentação de TCC
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowGrid((s) => !s)}
            className="gap-2"
          >
            <LayoutGrid className="h-4 w-4" />
            <span className="hidden sm:inline">Slides</span>
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={toggleFullscreen}
            className="gap-2"
          >
            <Maximize className="h-4 w-4" />
            <span className="hidden sm:inline">Tela cheia</span>
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handlePng}
            disabled={!!busy}
            className="gap-2"
          >
            {busy === "png" ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <ImageDown className="h-4 w-4" />
            )}
            <span className="hidden sm:inline">PNG do slide</span>
          </Button>
          <Button size="sm" onClick={handlePdf} disabled={!!busy} className="gap-2">
            {busy === "pdf" ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Download className="h-4 w-4" />
            )}
            <span className="hidden sm:inline">
              {progress ? `PDF ${progress.c}/${progress.t}` : "Baixar PDF (alta res.)"}
            </span>
          </Button>
        </div>
      </header>

      {/* Stage */}
      <main
        onMouseMove={isFullscreen ? revealControls : undefined}
        className={cn(
          "relative flex flex-1 items-center justify-center overflow-hidden",
          isFullscreen ? "p-0" : "p-6",
          isFullscreen && !showControls && "cursor-none",
        )}
      >
        <div ref={stageRef} className="flex h-full w-full items-center justify-center">
          <div
            className={cn(
              "relative shrink-0 overflow-hidden",
              isFullscreen ? "rounded-none" : "rounded-xl shadow-2xl ring-1 ring-border",
            )}
            style={{ width: SLIDE_W * scale, height: SLIDE_H * scale }}
          >
            <div
              style={{
                width: SLIDE_W,
                height: SLIDE_H,
                transform: `scale(${scale})`,
                transformOrigin: "top left",
              }}
            >
              {slides[active].render()}
            </div>
          </div>
        </div>

        {/* Prev / Next */}
        <button
          aria-label="Slide anterior"
          onClick={() => go(-1)}
          disabled={active === 0}
          className={cn(
            "absolute left-4 top-1/2 -translate-y-1/2 rounded-full border border-border bg-background/90 p-2 shadow-md backdrop-blur transition hover:bg-background disabled:opacity-30",
            isFullscreen && !showControls && "pointer-events-none opacity-0",
          )}
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
        <button
          aria-label="Próximo slide"
          onClick={() => go(1)}
          disabled={active === total - 1}
          className={cn(
            "absolute right-4 top-1/2 -translate-y-1/2 rounded-full border border-border bg-background/90 p-2 shadow-md backdrop-blur transition hover:bg-background disabled:opacity-30",
            isFullscreen && !showControls && "pointer-events-none opacity-0",
          )}
        >
          <ChevronRight className="h-6 w-6" />
        </button>

        {/* Fullscreen overlay controls */}
        {isFullscreen && (
          <div
            className={cn(
              "pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between px-6 pb-5 transition-opacity",
              showControls ? "opacity-100" : "opacity-0",
            )}
          >
            <span className="rounded-full bg-background/85 px-4 py-1.5 font-mono text-xs tabular-nums text-foreground shadow-md backdrop-blur">
              {String(active + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>
            <button
              aria-label="Sair da tela cheia"
              onClick={toggleFullscreen}
              className="pointer-events-auto flex items-center gap-2 rounded-full bg-background/85 px-4 py-1.5 text-xs font-medium text-foreground shadow-md backdrop-blur transition hover:bg-background"
            >
              <Minimize className="h-4 w-4" />
              Sair (Esc)
            </button>
          </div>
        )}
      </main>

      {/* Bottom progress dots */}
      <footer
        className={cn(
          "flex items-center justify-center gap-4 border-t border-border bg-background px-5 py-3",
          isFullscreen && "hidden",
        )}
      >
        <span className="font-mono text-xs tabular-nums text-muted-foreground">
          {String(active + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </span>
        <div className="flex items-center gap-1.5">
          {slides.map((s, i) => (
            <button
              key={s.id}
              aria-label={`Ir para ${s.title}`}
              onClick={() => setActive(i)}
              className={cn(
                "h-1.5 rounded-full transition-all",
                i === active ? "w-6 bg-accent" : "w-1.5 bg-border hover:bg-muted-foreground/50",
              )}
            />
          ))}
        </div>
        <span className="hidden font-mono text-xs text-muted-foreground md:inline">
          {slides[active].title}
        </span>
      </footer>

      {/* Grid overlay */}
      {showGrid && (
        <div className="absolute inset-0 z-50 flex flex-col bg-background/95 backdrop-blur">
          <div className="flex items-center justify-between border-b border-border px-6 py-4">
            <p className="font-serif text-xl font-semibold">Todos os slides</p>
            <Button variant="ghost" size="icon" onClick={() => setShowGrid(false)}>
              <X className="h-5 w-5" />
            </Button>
          </div>
          <div className="grid flex-1 grid-cols-2 gap-5 overflow-y-auto p-6 lg:grid-cols-3 xl:grid-cols-4">
            {slides.map((s, i) => (
              <button
                key={s.id}
                onClick={() => {
                  setActive(i)
                  setShowGrid(false)
                }}
                className={cn(
                  "group flex flex-col gap-2 text-left",
                )}
              >
                <div
                  className={cn(
                    "relative overflow-hidden rounded-lg ring-1 transition",
                    i === active ? "ring-2 ring-accent" : "ring-border group-hover:ring-muted-foreground/50",
                  )}
                  style={{ aspectRatio: "16 / 9" }}
                >
                  <div
                    className="absolute left-0 top-0 origin-top-left"
                    style={{ width: SLIDE_W, height: SLIDE_H, transform: "scale(0.225)" }}
                  >
                    {s.render()}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[11px] text-muted-foreground">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-xs font-medium">{s.title}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Offscreen native-resolution render targets for export */}
      <div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 -z-50 opacity-0"
        style={{ width: SLIDE_W, height: SLIDE_H, overflow: "hidden" }}
      >
        {slides.map((s, i) => (
          <div
            key={s.id}
            ref={(el) => {
              exportRefs.current[i] = el
            }}
            style={{ width: SLIDE_W, height: SLIDE_H }}
          >
            {s.render()}
          </div>
        ))}
      </div>
    </div>
  )
}
