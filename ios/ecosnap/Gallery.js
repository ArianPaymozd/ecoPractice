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

    const {projectName, setSelectingCoord, setFeatureCollection, setStationData, stationData, getStations, selectedCoord, date1, setDate1, date2, setDate2, curStation} = useGlobalState()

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
        <View>
            {Object.keys(curStation.stationData).length ? <>
            <Image style={{height: 200, width: 200}} source={{uri: curStation.stationData[date1][dir].fileData}} />
            <DropDownPicker
                open={dropdown1}
                value={date1}
                items={dateDropdown}
                setOpen={setDropdown1}
                // setValue={setSortState}
                onSelectItem={(item) => setDate1(item.value)}

                theme="DARK"
            />
            <Image style={{height: 200, width: 200}} source={{uri: curStation.stationData[date2][dir].fileData}} />
            <DropDownPicker
                open={dropdown2}
                value={date2}
                items={dateDropdown}
                setOpen={setDropdown2}
                // setValue={setSortState}
                onSelectItem={(item) => setDate2(item.value)}

                theme="DARK"
            />
            </> : null}
            <View style={{...gridArea(844, 9, [0, 0, 150, 9]), backgroundColor: "black"}}>
                <View style={{flexDirection: 'row', alignItems: "space-between"}}>
                    <Button onPress={() => {setLeaving(true)}} title="leave" />
                    <Text style={{color: "white"}}>Gallery</Text>
                </View>
                <View style={{marginTop: 50}}>
                    <Button title="show favorites" onPress={() => setShowFavorites(prev => !prev)} />
                    <Button onPress={() => setDir("N")} title="NORTH" />
                    <Button onPress={() => setDir("S")} title="SOUTH" />
                    <Button onPress={() => setDir("W")} title="WEST" />
                    <Button onPress={() => setDir("E")} title="EAST" />
                    <Button onPress={() => setDir("NE")} title="NORTH EAST" />
                    <Button onPress={() => setDir("NW")} title="NORTH WEST" />
                    <Button onPress={() => setDir("SW")} title="SOUTH WEST" />
                    <Button onPress={() => setDir("SE")} title="SOUTH EAST" />
                </View>
            </View>
        </View>
    )

}

export default Gallery