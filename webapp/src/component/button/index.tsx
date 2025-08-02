import React from 'react'
import { Link } from 'react-router-dom'
import { twMerge } from 'tailwind-merge'

export const Button = ({
    children,
    className,
    loading = false,
}: {
    children: React.ReactNode
    className?: string
    loading?: boolean
}) => {
    return (
        <button className={twMerge(className)} disabled={loading}>
            {children}
        </button>
    )
}

export const LinkButton = ({ children, to }: { children: React.ReactNode; to: string }) => {
    return (
        <Link className={twMerge('')} to={to}>
            {children}
        </Link>
    )
}
