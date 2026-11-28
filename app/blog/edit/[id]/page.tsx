import { getPost, editPost } from '@/lib/blog'
import { connection } from 'next/server'
import { notFound } from 'next/navigation'
import Field from '../../../components/Field'
import Button from '../../../components/Button'

type BlogPostPageProps = {
    params: Promise<{ id: string }>
}

export default async function EditPage(props: BlogPostPageProps) {
    await connection()

    const id = Number((await props.params).id)
    const post = await getPost(id)

    if (!post) {
        notFound()
    }

    return (
        <div className="max-w-xl mx-auto">
            <h1 className="text-2xl font-bold">
                Edit blog post
            </h1>

            <form action={editPost}>

                <input type="hidden" name="id" value={id} />

                <Field
                    label="Title"
                    name="title"
                    type="text"
                    defaultValue={post.title}
                    required
                />

                <label className="flex flex-col gap-2 m-4">
                    Content
                    <textarea
                        name="content"
                        defaultValue={post.content}
                        className="border rounded p-2"
                        rows={5}
                        required
                    />
                </label>

                <Button type="submit">
                    Save
                </Button>

            </form>
        </div>
    )
}