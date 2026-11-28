import { type ButtonHTMLAttributes } from 'react'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement>

export default function Button(props: ButtonProps) {
    const { className, ...buttonProps } = props

    return (
        <button
            className={`bg-blue-600 text-white p-2 m-4 rounded hover:bg-blue-700 ${className ?? ''}`}
            {...buttonProps}
        />
    )
}