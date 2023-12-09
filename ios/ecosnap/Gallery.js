import { useEffect, useState } from "react"
import { useGlobalState } from "./Context"
import { Button, Image, View, Text } from "react-native"
import DropDownPicker from "react-native-dropdown-picker"
import { gridArea } from "./layoutHelpers"


const Gallery = () => {
    const [dir, setDir] = useState("N")
    const [dateDropdown, setDateDropdown] = useState([])
    const [dropdown1, setDropdown1] = useState(false)
    const [dropdown2, setDropdown2] = useState(false)
    const [directionDropdown, setDirectionDropdown] = useState(false)

    const {projectName, setSelectingCoord, setFeatureCollection, setStationData, stationData, getStations, selectedCoord, date1, setDate1, date2, setDate2, curStation, setLeaving} = useGlobalState()

    useEffect(() => {
        getStations()
    }, [])
    useEffect(() => {
        if (Object.keys(curStation).length === 0) return
        const dates = Object.keys(curStation.stationData)
        const info = dates.map(date => {
            return {label: date, value: date}
        })
        setDateDropdown(info)
    }, [JSON.stringify(curStation)])

    return (
        <View style={{...gridArea(844, 9, [0, 0, 844, 9]), backgroundColor: "black"}}>
            <View style={{...gridArea(844, 9, [68, 1, 150, 8]), flexDirection: 'row', alignItems: "space-between", borderWidth: 1, borderColor: 'white'}}>
                <Button onPress={() => {setLeaving(true)}} title="leave" />
                <Text style={{color: "white"}}>Gallery</Text>
            </View>
            <View style={{...gridArea(844, 9, [150, 1, 200, 8])}}>
                {/* <Button title="show favorites" onPress={() => setShowFavorites(prev => !prev)} /> */}
                <DropDownPicker
                    // <Button onPress={() => setDir("N")} title="NORTH" />
                    // <Button onPress={() => setDir("S")} title="SOUTH" />
                    // <Button onPress={() => setDir("W")} title="WEST" />
                    // <Button onPress={() => setDir("E")} title="EAST" />
                    // <Button onPress={() => setDir("NE")} title="NORTH EAST" />
                    // <Button onPress={() => setDir("NW")} title="NORTH WEST" />
                    // <Button onPress={() => setDir("SW")} title="SOUTH WEST" />
                    // <Button onPress={() => setDir("SE")} title="SOUTH EAST" />
                    open={directionDropdown}
                    setOpen= {setDirectionDropdown}
                    value={dir}
                    items={[
                        {label: "North", value: "N"},
                        {label: "Northeast", value: "NE"},
                        {label: "East", value: "E"},
                        {label: "Southeast", value: "SE"},
                        {label: "South", value: "S"},
                        {label: "Southwest", value: "SW"},
                        {label: "West", value: "W"},
                        {label: "Northwest", value: "NW"},
                    ]}
                    onSelectItem={(item) => setDir(item.value)}
                    zIndex={999999}
                />
            </View>
            <View style={{...gridArea(844, 9, [240, 1, 844, 8])}}>
                {Object.keys(curStation.stationData).length ? <>
                <DropDownPicker
                    open={dropdown1}
                    value={date1}
                    items={dateDropdown}
                    setOpen={setDropdown1}
                    // setValue={setSortState}
                    onSelectItem={(item) => setDate1(item.value)}

                    theme="DARK"
                />
                <Image style={{height: 200, width: 200}} source={{uri: curStation.stationData[date1][dir].fileData}} />
                <DropDownPicker
                    open={dropdown2}
                    value={date2}
                    items={dateDropdown}
                    setOpen={setDropdown2}
                    // setValue={setSortState}
                    onSelectItem={(item) => setDate2(item.value)}

                    theme="DARK"
                />
                <Image style={{height: 200, width: 200}} source={{uri: curStation.stationData[date2][dir].fileData}} />
                </> : null}
            </View>
        </View>
    )

}

export default Gallery