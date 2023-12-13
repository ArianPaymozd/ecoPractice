import { useEffect, useState } from "react"
import { useGlobalState } from "./Context"
import { Button, Image, View, Text, TouchableOpacity, ScrollView, TextInput } from "react-native"
import DropDownPicker from "react-native-dropdown-picker"
import { gridArea } from "./layoutHelpers"
import { useUniversalState } from "../Context";
import AsyncStorage from "@react-native-async-storage/async-storage"


const Gallery = () => {
    const [dir, setDir] = useState("N")
    const [dateDropdown, setDateDropdown] = useState([])
    const [dropdown1, setDropdown1] = useState(false)
    const [dropdown2, setDropdown2] = useState(false)
    const [directionDropdown, setDirectionDropdown] = useState(false)
    const [photoStationDropdown, setPhotoStationDropdown] = useState(false)
    const [photoStationName, setPhotoStationName] = useState("")
    const [editing, setEditing] = useState(false)
    const [newStationName, setNewStationName] = useState(null)
    const [newImage1, setNewImage1] = useState(null)
    const [newImage2, setNewImage2] = useState(null)
    const [newCaption1, setNewCaption1] = useState(null)
    const [newCaption2, setNewCaption2] = useState(null)
    const { projectName, setSelectingCoord, setFeatureCollection, setStationData, stationData, getStations, selectedCoord, date1, setDate1, date2, setDate2, curStation, setLeaving} = useGlobalState()
    const { stationID, setStationID } = useUniversalState()

    REACT_APP_BUCKET="photostationapp"
    REACT_APP_REGION="us-west-1"
    REACT_APP_ACCESS_KEY_ID="AKIAR7SMBABK7YSCLHUX"
    REACT_APP_SECRET_ACCESS_KEY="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"
    REACT_APP_ECOSPHERE_SERVER="https://ecoanalytics.org"
    REACT_APP_ECOSPHERE_FRONT="https://ecoanalytics.org/dashboard"
    REACT_APP_ECOSNAP_PROXY="https://ecoanalytics.org/ecosnap/api"


    useEffect(() => {
        getStations()
    }, [stationID])
    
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

    const startEditing = () => {
        setEditing(true)
        setNewStationName(curStation.stationName)
        setNewCaption1(curStation.stationData[date1][dir].caption)
        setNewImage1(curStation.stationData[date1][dir].fileData)
        setNewCaption2(curStation.stationData[date2][dir].caption)
        setNewImage2(curStation.stationData[date2][dir].fileData)
    }


    const handleSaveCaption = async (caption, date, dir) => {
        await fetch(`${REACT_APP_ECOSNAP_PROXY}/project/update-caption`, {
            method: "POST",
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `JWT ${JSON.parse(AsyncStorage.getItem('token'))}`,
            },
            body: JSON.stringify({
                stationID: stationID,
                date: date,
                dir: dir,
                caption: caption
            }),
        })
        await getStations()
    }

    return (
        <View style={{...gridArea(844, 9, [0, 0, 844, 9]), backgroundColor: "black"}}>
            <View style={{...gridArea(844, 9, [68, 1, 150, 8]), flexDirection: 'row', alignItems: "center"}}>
                <Button onPress={() => {setLeaving(true)}} title="leave" />
                {!editing 
                ? <Text style={{color: "white"}}>Gallery</Text>
                : <View style={{borderColor: 'white', borderWidth: 1}}>
                    <TextInput 
                        placeholder={curStation.stationName}
                        value={newStationName} 
                        onChangeText={setNewStationName} 
                        style={{color: 'white'}} 
                        placeholderTextColor={{}}
                        placeholderStyle={{}}
                    />
                </View>}
            </View>
            {!editing ? <View style={{...gridArea(844, 9, [125, 1, 235, 8]), flexDirection: 'row', justifyContent: "space-between", alignItems: 'center', zIndex: 99}}>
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
                {!editing ? <TouchableOpacity onPress={() => startEditing()}><Text style={{color: 'white'}}>Edit</Text></TouchableOpacity> : null}
            </View> : null}
            <Button title="edit" onPress={() => setEditing(false)} />
            <View style={!editing ? {...gridArea(844, 9, [245, 1, 300, 8]), zIndex: 9} : {...gridArea(844, 9, [150, 1, 300, 8]), zIndex: 9}}>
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
            <View style={!editing ? {...gridArea(844, 9, [325, 1, 844, 8])} : {...gridArea(844, 9, [225, 1, 844, 8])}}> 
                {!editing 
                ? <ScrollView>
                    {Object.keys(curStation.stationData).length ? <> 
                    <View style={{width: 171, zIndex: 9}}>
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
                    {curStation !== undefined && Object.keys(curStation.stationData).length && date1 ? 
                    <Image style={{height: 159, width: 358}} source={{uri: curStation.stationData[date1][dir].fileData}} /> : null}
                    <View style={{width: 171, zIndex: 9}}>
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
                    {curStation !== undefined && Object.keys(curStation.stationData).length && date2 ? 
                    <Image style={{height: 159, width: 358}} source={{uri: curStation.stationData[date2][dir].fileData}} /> : null}
                    </> : null}
                </ScrollView>
                : <ScrollView>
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
                    <Image style={{height: 159, width: 358}} source={{uri: newImage1}} />
                    <TextInput 
                        placeholder='Add caption (optional)' 
                        value={newCaption1} 
                        onChangeText={setNewCaption1} 
                        style={{color: 'white'}} 
                        placeholderTextColor='white'
                        placeholderStyle={{}}
                    />
                    <View style={{width: 171, marginTop: 20}}>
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
                    <Image style={{height: 159, width: 358}} source={{uri: newImage2}} />
                    <TextInput 
                        placeholder='Add caption (optional)' 
                        value={newCaption2} 
                        onChangeText={setNewCaption2} 
                        style={{color: 'white'}} 
                        placeholderTextColor='white'
                        placeholderStyle={{}}
                    />
                    <View>
                        <Button title="Save" />
                        <Button title='Cancel' onPress={() => setEditing(false)} />
                    </View>
                </ScrollView>}
            </View>
        </View>
    )

}

export default Gallery