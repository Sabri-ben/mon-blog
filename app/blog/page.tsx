import { getPosts, deletePost } from '@/lib/blog'
import { connection } from 'next/server'
import Button from '../components/Button'
import Link from 'next/link'

export default async function BlogPage() {
    await connection()
    const posts = await getPosts()

    return (
        <>
            <h1>Blog</h1>

            <ul>
                {posts.map((post, id) => (
                    <li key={id}>
                        <form action={deletePost.bind(null, id)}>
                            <Link href={`/blog/${id}`}>
                                  {post.title}
                            </Link>
                            <Link href={`/blog/edit/${id}`} className="m-4">
                                   Edit
                            </Link>

                            <Button type="submit">
                                Delete
                            </Button>
                        </form>
                    </li>
                ))}
            </ul>
        </>
    )
}