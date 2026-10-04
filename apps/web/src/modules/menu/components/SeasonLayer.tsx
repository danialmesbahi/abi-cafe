/* eslint-disable @next/next/no-img-element */
import type { CSSProperties } from 'react'
import type { SeasonTheme } from '../season'
import { SEASON_LAYERS } from '../seasonLayers.data'
import m from './seasonLayer.module.css'

/** A month's (or season's) decorations, attached around its card's edges like on a hand-made
 *  card (the middle, where the drink and the words are, stays empty):
 *  - garland: a swag of its leaves and fruit hung across the card's top, with little pendants;
 *  - corner: a sprig bursting from a top corner (the other corner wears it mirrored);
 *  - perch: two or three of its things sitting on the edge of the card's inner panel;
 *  - back: a fan of its leaves peeking out from behind that panel;
 *  - strip: its leaves and fruit laid along the card's bottom edge.
 * Files: public/brand/seasons/layers/<theme>/ (cut by design/generated/v2/slice_season_layers.py). */
export type SeasonPiece = 'garland' | 'corner' | 'perch' | 'back' | 'strip'

export const hasLayers = (theme: SeasonTheme) => theme in SEASON_LAYERS

export function SeasonLayer({ theme, piece, className, style }: { theme: SeasonTheme; piece: SeasonPiece; className?: string; style?: CSSProperties }) {
  const size = (SEASON_LAYERS as Record<string, Record<SeasonPiece, readonly number[]>>)[theme]?.[piece]
  if (!size) return null
  return <img src={`/brand/seasons/layers/${theme}/${piece}.webp`} alt="" width={size[0]} height={size[1]} loading="lazy" decoding="async" draggable={false} className={className} style={style} data-piece={piece} aria-hidden="true" />
}

/** The same decorations on a small tile (the staff rooms' previews of the card): the garland
 *  across its top and a sprig in its far corner, the words on the tile's own ground. */
export function SeasonMini({ theme, className }: { theme: SeasonTheme; className?: string }) {
  return (
    <div className={`${m.mini} ${className ?? ''}`} aria-hidden="true">
      <SeasonLayer theme={theme} piece="garland" className={m.garland} />
      <SeasonLayer theme={theme} piece="corner" className={m.corner} />
    </div>
  )
}
