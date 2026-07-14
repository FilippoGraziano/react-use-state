import "../components-css/Card.css"
import { useState } from "react"

const Card = props => {

    const [state, setState] = useState(false)

    return (

        <div className="card">
            <button onClick={() => setState(state => !state)}>{props.title}</button>

            {state ?
                <div className="description-container">
                    <h2>{props.title}</h2>
                    <p>{props.description}</p>
                </div>
                : undefined
            }
        </div>

    )
}

export default Card