import "./notFound.css"
import { useEffect } from "react"
import { useNavigate } from "react-router"


export function NotFound(){
    const navigate = useNavigate();

    useEffect(() => {
        setTimeout(() => {
            navigate("/")
        }, 1000)
    })

    return (
        <section className="notFoundSection">
            <p><h1>FILE NOT FOUND</h1></p>
        </section>
    )
}