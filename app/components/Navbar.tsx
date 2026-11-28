import Link from 'next/link'

export default function Navbar() {
    return (
        <nav className="bg-blue-600 dark:bg-gray-800 p-4 text-white">
            <ul className="flex flex-col gap-4 md:flex-row">
                <li><Link href="/">Home</Link></li>
                <li><Link href="/cv">CV</Link></li>
                <li><Link href="/login">Login</Link></li>
                <li><Link href="/blog/new">New post</Link></li>
            </ul>
        </nav>
    )
}