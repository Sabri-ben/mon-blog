import Field from '../components/Field'
import Button from '../components/Button'

export default function Page() {
    return (
        <div className="max-w-md mx-auto">
            <h1 className="text-2xl font-bold">
                Login
            </h1>

            <form>
                <Field
                    label="Email"
                    type="email"
                    required
                />

                <Field
                    label="Password"
                    type="password"
                    required
                />

                <Button type="button">
                    Login
                </Button>
            </form>
        </div>
    )
}