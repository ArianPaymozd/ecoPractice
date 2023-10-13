import { View } from "react-native"
import { useGlobalState } from "../Context"

const BufferScreen = ({visible}) => {
    const {deviceHeight, deviceWidth} = useGlobalState()
    if (!visible) return
    return (
        <View style={{width: deviceWidth, height: deviceHeight, position: "absolute", top: 0, left: 0, zIndex: 10, backgroundColor: "blue"}}>

        </View>
    )
}

export default BufferScreen