import { useEffect, useState } from "react"
import { useGlobalState } from "./Context"
import { Button, Image, View, Text, TouchableOpacity, ScrollView } from "react-native"
import DropDownPicker from "react-native-dropdown-picker"
import { gridArea } from "./layoutHelpers"
import { useUniversalState } from "../Context";


const Gallery = () => {
    const [dir, setDir] = useState("N")
    const [dateDropdown, setDateDropdown] = useState([])
    const [dropdown1, setDropdown1] = useState(false)
    const [dropdown2, setDropdown2] = useState(false)
    const [directionDropdown, setDirectionDropdown] = useState(false)
    const [photoStationDropdown, setPhotoStationDropdown] = useState(false)
    const [photoStationName, setPhotoStationName] = useState("")

    const { projectName, setSelectingCoord, setFeatureCollection, setStationData, stationData, getStations, selectedCoord, date1, setDate1, date2, setDate2, curStation, setLeaving} = useGlobalState()
    const { stationID, setStationID } = useUniversalState()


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

    useEffect(() => {
        console.log('test');
    }, [stationID]);

    return (
        <View style={{...gridArea(844, 9, [0, 0, 844, 9]), backgroundColor: "black"}}>
            <View style={{...gridArea(844, 9, [68, 1, 150, 8]), flexDirection: 'row', alignItems: "center"}}>
                <Button onPress={() => {setLeaving(true)}} title="leave" />
                <Text style={{color: "white"}}>Gallery</Text>
            </View>
            <View style={{...gridArea(844, 9, [125, 1, 235, 8]), flexDirection: 'row', justifyContent: "space-between", alignItems: 'center', zIndex: 99}}>
                <View style={{width: 171}}>
                    <DropDownPicker
                        open={photoStationDropdown}
                        setOpen={setPhotoStationDropdown}
                        items={stationData.map((station) => {
                            return {label: station.stationName, value: station.stationID}
                        })}
                        value={stationID}
                        onSelectItem={(item) => setStationID(item.value)}

                    />
                </View>
                <TouchableOpacity><Text style={{color: 'white'}}>Edit</Text></TouchableOpacity>
            </View>
            <View style={{...gridArea(844, 9, [245, 1, 300, 8]), zIndex: 9}}>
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
                />
            </View>
            <View style={{...gridArea(844, 9, [325, 1, 844, 8])}}> 
                <ScrollView>
                    {Object.keys(curStation.stationData).length ? <> 
                    <View style={{width: 171}}>
                        <DropDownPicker
                            open={dropdown1}
                            value={date1}
                            items={dateDropdown}
                            setOpen={setDropdown1}
                            // setValue={setSortState}
                            onSelectItem={(item) => setDate1(item.value)}

                            theme="DARK"
                        />
                        
                    </View>
                    
                    <Image style={{height: 159, width: 358}} source={{uri: curStation.stationData[date1][dir].fileData}} />

                    <View style={{width: 171}}>
                        <DropDownPicker
                            open={dropdown2}
                            value={date2}
                            items={dateDropdown}
                            setOpen={setDropdown2}
                            // setValue={setSortState}
                            onSelectItem={(item) => setDate2(item.value)}

                            theme="DARK"
                        />
                    </View>
                    <Image style={{height: 159, width: 358}} source={{uri: curStation.stationData[date2][dir].fileData}} />
                    </> : null}
                </ScrollView>
            </View>
        </View>
    )

}

export default Gallery