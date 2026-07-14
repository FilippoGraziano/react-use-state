import "../components-css/Main.css"
import { useState } from "react"
import Buttons from "./Buttons"
import Card from "./Card"

const Main = props => {

    const [state, setState] = useState(1)

    return (
        <main className="container">
            {props.buttons.map(element => (

                <Buttons 
                    key= {element.id}
                    title= {element.title}
                    toggleActive= {() => setState(element.id)}
                />

            ))}

            {props.languages.map(element => (
                
                <Card
                    key={element.id}
                    title={element.title}
                    description={element.description}
                    state= {state === element.id}
                />

            ))}
        </main>
    )
}

export default Main