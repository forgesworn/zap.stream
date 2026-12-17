import { drawCanvas, encode, QrCapacityError } from "@forgesworn/qr"
import { useEffect, useMemo, useRef } from "react"

export interface QrCodeProps {
  data?: string
  link?: string
  height?: number
  width?: number
  className?: string
}

export default function QrCode({ data, link, height = 256, width = 256, className }: QrCodeProps) {
  const ref = useRef<HTMLCanvasElement>(null)
  const code = useMemo(() => {
    if (!data) return null
    try {
      return encode(data, { ecc: "M" })
    } catch (error) {
      // A long invoice may only fit the adjacent copy field.
      if (error instanceof QrCapacityError) return null
      throw error
    }
  }, [data])

  const size = Math.min(width, height)
  useEffect(() => {
    if (ref.current && code) drawCanvas(ref.current, code, { width: Math.max(code.size + 8, size * 2) })
  }, [code, size, link])

  if (!code) return null
  const canvas = <canvas ref={ref} aria-label="QR" style={{ width: size, height: "auto" }} />
  return (
    <div className={`qr${className ? ` ${className}` : ""}`}>
      {link ? <a href={link}>{canvas}</a> : canvas}
    </div>
  )
}
