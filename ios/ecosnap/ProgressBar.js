import { useSpring, a } from "react-spring"

const ProgressBar = ({progress}) => {
    const loadingStyles = useSpring({
        width: `${progress * 5}em`,
        height: "15px",
        position: "absolute",
        top: 0,
        left: 0,
        background: "blue",
        zIndex: 10
    })
    return (
        <div style={{width: "5em", height: "15px", border: "1px solid black", background: "white", position: "relative"}}>
            <a.div style={loadingStyles}>
                {Math.round(progress * 100)}
            </a.div>
        </div>
    )
}

export default ProgressBar