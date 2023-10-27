import { useEffect } from "react"
import { CircularProgressbarWithChildren } from "react-circular-progressbar"

const ImagePreview = ({image, progress, name, coords}) => {
    return (
        <div className="image-preview">
            <CircularProgressbarWithChildren value={progress}>
                <img src={image} style={{height: '90%', width: '90%', borderRadius: '50%'}} />
            </CircularProgressbarWithChildren>
            {name}
            {coords ? coords : null}
        </div>
    )
}

export default ImagePreview