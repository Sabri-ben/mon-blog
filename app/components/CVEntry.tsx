import { type ReactNode } from 'react'

type CVEntryProps = {
    title: string
    employer: string
    children?: ReactNode
}

export default function CVEntry(props: CVEntryProps) {
    return (
        <div className="border rounded p-4 m-4">
            <h3 className="text-xl font-bold">
                {props.title}, {props.employer}
            </h3>
            {props.children}
        </div>
    )
}