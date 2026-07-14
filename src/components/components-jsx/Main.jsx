import { useState } from "react"
import Card from "./Card"
import "../components-css/Main.css"

const Main = props => {

    return (
        <main className="container">
            {props.languages.map(element => (

                <Card
                    key={element.id}
                    title={element.title}
                    description={element.description}
                />

            ))}
        </main>
    )
}

export default Main