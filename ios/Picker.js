import { Button, ScrollView, Text, TouchableOpacity, View } from "react-native"
import { gridArea } from "./layoutHelpers"
import { useUniversalState } from "./Context"

const Picker = ({items, set, toggler, name}) => {
    const {deviceHeight, deviceWidth} = useUniversalState()
    const titleHeight = 60
    const itemHeight = 40
    const maxModalHeight = Math.round(((844 - 56) / 844) * deviceHeight)

    const getRows = (height) => {
        const rowHeight = deviceHeight / 844
        return Math.ceil(height / rowHeight)
    }

    const fullHeight = getRows(items.length * itemHeight) + getRows(titleHeight)
    const modalHeight = fullHeight >= 788 ? 56 : 844 - fullHeight
    return (
        <>
            <View style={{...gridArea(844, 9, [0, 0, 844, 9]), backgroundColor: "black", opacity: .95, zIndex: 2000}}></View>
            <View style={{...gridArea(844, 9, [modalHeight, 0, 844, 9]), backgroundColor: "black", zIndex: 2001}}>
                <View style={{flexDirection: "row", height: titleHeight, width: deviceWidth}} >
                    <Button title="close" onPress={() => toggler(false)} />
                    <Text style={{color: "white"}}>{name}</Text>
                </View>
                {fullHeight <= 788 
                ? items.map((item, idx) => {
                    return (
                        <TouchableOpacity onPress={() => set(item.value)}>
                            <View style={{height: itemHeight, width: deviceWidth}}>
                                <Text style={{color: "white"}}>{item.label}</Text>
                            </View>
                        </TouchableOpacity>
                    )
                }) 
                : <ScrollView style={{width: deviceWidth, height: maxModalHeight - titleHeight}}>
                    {items.map((item, idx) => {
                        return (
                            <TouchableOpacity onPress={() => set(item.value)}>
                                <View style={{height: itemHeight, width: deviceWidth}}>
                                    <Text style={{color: "white"}}>{item.label}</Text>
                                </View>
                            </TouchableOpacity>
                        )
                    })}
                </ScrollView>}
            </View>
        </>
    )
}

export default Picker