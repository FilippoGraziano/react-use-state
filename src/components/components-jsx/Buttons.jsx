import "../components-css/Buttons.css"

const Buttons = props => {

    return (

        <button onClick={props.toggleActive}>{props.title}</button>

    )
}

export default Buttons