import CVEntry from '../components/CVEntry'

export default function Page() {
    return (
        <>
            <h1>Mon CV</h1>

            <CVEntry title="Étudiant" employer="École d'ingénieurs">
                Études en ingénierie informatique.
            </CVEntry>

            <CVEntry title="Projet informatique" employer="Technoweb">
                Création d'un blog avec Next.js.
            </CVEntry>
        </>
    )
}