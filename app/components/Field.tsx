import { type InputHTMLAttributes } from 'react'

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
    label: string
    inputClassName?: string
}

export default function Field(props: InputProps) {
    const { className, label, inputClassName, ...inputProps } = props

    return (
        <label className={`flex flex-col gap-2 m-4 ${className ?? ''}`}>
            {label}
            <input
                className={`border rounded p-2 ${inputClassName ?? ''}`}
                {...inputProps}
            />
        </label>
    )
}