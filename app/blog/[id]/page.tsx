import { getPost } from '@/lib/blog'
import { connection } from 'next/server'
import { notFound } from 'next/navigation'

type BlogPostPageProps = {
    params: Promise<{ id: string }>
}

export default async function BlogPostPage(props: BlogPostPageProps) {
    await connection()

    const id = Number((await props.params).id)
    const post = await getPost(id)

    if (!post) {
        notFound()
    }

    return (
        <>
            <h1 className="text-2xl font-bold">
                {post.title}
            </h1>

            <p>{post.content}</p>
        </>
    )
}