import { Link } from "react-router"

function Page1() {
    return (
        <div class="transition delay-150 duration-3000 ease-in-out hover:-translate-y-1 hover:scale-110 hover:bg-indigo-100">
            <p>
                <h1>Look at mee, I'm a fucking web developer! :D </h1>
            </p>
            <Link to="/">Take me back, bitch!</Link>
        </div >
    )
}

export default Page1