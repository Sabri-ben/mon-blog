import Field from '../../components/Field'
import Button from '../../components/Button'
import { createPost } from '@/lib/blog'

export default function Page() {
    return (
        <div className="max-w-xl mx-auto">
            <h1 className="text-2xl font-bold">
                New blog post
            </h1>

            <form action={createPost}>
                <Field
                    label="Title"
                    name="title"
                    type="text"
                    required
                />

                <label className="flex flex-col gap-2 m-4">
                    Content
                    <textarea
                        name="content"
                        className="border rounded p-2"
                        rows={5}
                        required
                    />
                </label>

                <Button type="submit">
                    Publish
                </Button>
            </form>
        </div>
    )
}