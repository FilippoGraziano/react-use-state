import "../components-css/Card.css"

const Card = props => {

    const cardClasses = `card${props.state ? ` active` : ``}`

    return (
        <div key={props.id} className={cardClasses}>

            <h2>{props.title}</h2>
            <p>{props.description}</p>

        </div>
    )
}

export default Card