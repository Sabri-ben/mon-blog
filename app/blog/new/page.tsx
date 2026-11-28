import Field from '../../components/Field'
import Button from '../../components/Button'

export default function Page() {
    return (
        <div className="max-w-xl mx-auto">
            <h1 className="text-2xl font-bold">
                New blog post
            </h1>

            <form>
                <Field label="Title" type="text" required />

                <label className="flex flex-col gap-2 m-4">
                    Content
                    <textarea
                        className="border rounded p-2"
                        rows={5}
                        required
                    />
                </label>

                <Button type="button">
                    Publish
                </Button>
            </form>
        </div>
    )
}