import type { CSSProperties } from 'react'
import { twMerge } from 'tailwind-merge'
import css from './index.module.css'

export type MyCustomCSS = {
    '--color'?: string
    'border-width'?: string
} & CSSProperties

export const Loader = ({
    type,
    color,
    borderWidth,
}: {
    type: 'page' | 'section'
    color?: string
    borderWidth?: string
}) => (
    <div
        className={twMerge(css.loader, css[`type-${type}`])}
        style={
            {
                '--color': color,
                '--border-width': borderWidth,
            } as MyCustomCSS
        }
    />
)
