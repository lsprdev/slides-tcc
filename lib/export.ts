"use client"

import { toPng } from "html-to-image"
import { jsPDF } from "jspdf"

// Native slide canvas dimensions (16:9)
export const SLIDE_W = 1280
export const SLIDE_H = 720

async function nodeToPng(node: HTMLElement, scale: number): Promise<string> {
  // Render at high resolution for crisp exports
  return toPng(node, {
    width: SLIDE_W,
    height: SLIDE_H,
    pixelRatio: scale,
    cacheBust: true,
    backgroundColor: "#ffffff",
    style: {
      margin: "0",
      transform: "none",
    },
  })
}

export async function exportSlidePng(
  node: HTMLElement,
  index: number,
  scale = 3,
) {
  const dataUrl = await nodeToPng(node, scale)
  const link = document.createElement("a")
  link.download = `slide-${String(index + 1).padStart(2, "0")}.png`
  link.href = dataUrl
  link.click()
}

export async function exportDeckPdf(
  getNode: (index: number) => Promise<HTMLElement>,
  count: number,
  scale = 3,
  onProgress?: (current: number, total: number) => void,
) {
  const pdf = new jsPDF({
    orientation: "landscape",
    unit: "px",
    format: [SLIDE_W, SLIDE_H],
    compress: true,
  })

  for (let i = 0; i < count; i++) {
    onProgress?.(i + 1, count)
    const node = await getNode(i)
    const dataUrl = await nodeToPng(node, scale)
    if (i > 0) pdf.addPage([SLIDE_W, SLIDE_H], "landscape")
    pdf.addImage(dataUrl, "PNG", 0, 0, SLIDE_W, SLIDE_H, undefined, "FAST")
  }

  pdf.save("apresentacao-tcc-modelos-multimodais.pdf")
}
