import { useEffect, useState } from "react"
import { useGlobalState } from "./Context"
import { Button, Image, View, Text, TouchableOpacity, ScrollView, StyleSheet, TextInput } from "react-native"
import DropDownPicker from "react-native-dropdown-picker"
import { gridArea } from "./layoutHelpers"
import { useUniversalState } from "../Context";
import AsyncStorage from "@react-native-async-storage/async-storage"
import * as ImagePicker from 'expo-image-picker';

import EcoLeave from './assets/icons/EcoLeave.svg';
import Picker from "../Picker"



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
    const [showDate1Picker, setShowDate1Picker] = useState(false)
    const { projectName, setSelectingCoord, setFeatureCollection, setStationData, stationData, getStations, selectedCoord, date1, setDate1, date2, setDate2, curStation, setLeaving} = useGlobalState()
    const { stationID, setStationID, projectID } = useUniversalState()

    REACT_APP_BUCKET="photostationapp"
    REACT_APP_REGION="us-west-1"
    REACT_APP_ACCESS_KEY_ID="AKIAR7SMBABK7YSCLHUX"
    REACT_APP_SECRET_ACCESS_KEY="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"
    REACT_APP_ECOSPHERE_SERVER="https://ecoanalytics.org"
    REACT_APP_ECOSPHERE_FRONT="https://ecoanalytics.org/dashboard"
    REACT_APP_ECOSNAP_PROXY="https://ecoanalytics.org/ecosnap/api"


    const myBucket = new AWS.S3({
        params: { Bucket: REACT_APP_BUCKET},
        region: REACT_APP_REGION,
    })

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



  const fetchImageFromUri = async (uri) => {
    const response = await fetch(uri);
    const blob = await response.blob();
    return blob;
  };

    const handleSaveImage = async (date, file) => {
        AWS.config.update({ region: REACT_APP_REGION });
        const s3 = new AWS.S3({ apiVersion: '2006-03-01' });
        let bucketParams = {
          Bucket: REACT_APP_BUCKET,
          Prefix: `${projectID}/${stationID}/${date}/${dir}/`,
        };
        const deleteParams = {
          Bucket: REACT_APP_BUCKET,
          Delete: { Objects: [] },
        };
        s3.listObjects(bucketParams, function (err, listedObjects) {
          listedObjects.Contents.forEach(({ Key }) => {
            deleteParams.Delete.Objects.push({ Key });
          });
    
          s3.deleteObjects(deleteParams, function (err, data) {
            if (err) console.log(err, err.stack); // an error occurred
          });
        });
        const image = await fetchImageFromUri(file)
        const params = {
          Body: image,
          Bucket: REACT_APP_BUCKET,
          Key: `${projectID}/${stationID}/${date}/${dir}/${file.name}`
        };
        const upload = new AWS.S3({apiVersion: "2006-03-01"}).putObject(params)
        .on('httpUploadProgress', (evt) => {
            console.log(Math.round((evt.loaded / evt.total) * 100))
        })
        .promise()
        await upload
        const signedParams = {Bucket: params.Bucket, Key: params.Key, Expires: 2628002};
        const url = myBucket.getSignedUrl('getObject', signedParams);
        const imageLink = url
        await fetch(`${REACT_APP_ECOSNAP_PROXY}/project/update-image`, {
          method: "POST",
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
          },
          body: JSON.stringify({
            stationID: stationID,
            date: date,
            dir: dir,
            image: imageLink
          }),
        })
    }

    const handleSaveCaption = async (caption, date) => {
        await fetch(`${REACT_APP_ECOSNAP_PROXY}/project/update-caption`, {
            method: "POST",
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
            },
            body: JSON.stringify({
                stationID: stationID,
                date: date,
                dir: dir,
                caption: caption
            }),
        })
    }

    const handleSaveName = async () => {
        await fetch(`${REACT_APP_ECOSNAP_PROXY}/project/rename`, {
            method: "POST",
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
            },
            body: JSON.stringify({
                stationID: stationID,
                newName: newStationName
            }),
        })
    }

    const handleImageSelect = async (image) => {
        let result = await ImagePicker.launchImageLibraryAsync({
          mediaTypes: "Images",
          allowsMultipleSelection: false
        });
        if (image === 1) {
            setNewImage1(result.assets[0].uri)
        } else {
            setNewImage2(result.assets[0].uri)
        }
      }

    const handleSave = async () => {
        if (newImage1 !== curStation.stationData[date1][dir].fileData) {
            await handleSaveImage(date1, newImage1)
        }
        if (newImage2 !== curStation.stationData[date2][dir].fileData) {
            await handleSaveImage(date2, newImage2)
        }
        if (newCaption1 !== curStation.stationData[date1][dir].caption) {
            await handleSaveCaption(newCaption1, date1)
        }
        if (newCaption2 !== curStation.stationData[date2][dir].caption) {
            await handleSaveCaption(newCaption2)
        }
        if (newStationName !== curStation.stationName) {
            await handleSaveName()
        }

        await getStations()
    }

    return (
        <>
        <View style={{...gridArea(844, 9, [0, 0, 844, 9]), backgroundColor: "#222222"}}>
            <View style={{...gridArea(844, 9, [0, 1, 844, 8])}}>
                <View style={{flexDirection: 'row', alignItems: 'center', marginTop: 68}}>
                    <TouchableOpacity onPress={() => setLeaving(true)} style={{width: 39}}>
                        <EcoLeave />
                    </TouchableOpacity>
                    {!editing 
                    ? <Text style={styles.headerText}>Gallery</Text>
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
                {!editing 
                ? <TouchableOpacity onPress={() => startEditing()}>
                    <Text style={{fontFamily: 'Poppins-SemiBold', color: '#93DDFF'}}>Edit</Text>
                </TouchableOpacity> 
                : null}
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
                    {Object.keys(curStation.stationData).length 
                    ? <> 
                        <View style={{width: 171, zIndex: 9}}>
                            <TouchableOpacity onPress={() => setShowDate1Picker(true)}>
                                <Text style={{color: "white"}}>{date1} 🔻</Text>
                            </TouchableOpacity>
                        </View>
                        {curStation !== undefined && Object.keys(curStation.stationData).length && date1 
                        ? <Image style={{height: 159, width: 358, borderRadius: 7}} source={{uri: curStation.stationData[date1][dir].fileData}} /> 
                        : null}
                        <View style={{width: 171, zIndex: 9}}>
                            <DropDownPicker
                                open={dropdown2}
                                value={date2}
                                items={dateDropdown}
                                setOpen={setDropdown2}
                                onSelectItem={(item) => setDate2(item.value)}
                                theme="DARK"
                            />
                        </View>
                        {curStation !== undefined && Object.keys(curStation.stationData).length && date2 
                        ? <Image style={{height: 159, width: 358, borderRadius: 7}} source={{uri: curStation.stationData[date2][dir].fileData}} /> 
                        : null}
                    </> 
                    : null}
                </ScrollView>
                : <ScrollView>
                    <View style={{height:750}}>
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
                        <Button title="replace" onPress={() => handleImageSelect(1)} />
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
                        <Button title="replace" onPress={() => handleImageSelect(2)} />
                        <TextInput 
                            placeholder='Add caption (optional)' 
                            value={newCaption2} 
                            onChangeText={setNewCaption2} 
                            style={{color: 'white'}} 
                            placeholderTextColor='white'
                            placeholderStyle={{}}
                        />
                        <View>
                            <Button title="Save" onPress={() => handleSave()} />
                            <Button title='Cancel' onPress={() => setEditing(false)} />
                        </View>
                    </View>
                </ScrollView>}
            </View>
        </View>
        {showDate1Picker ? <Picker set={setDate1} items={dateDropdown} toggler={setShowDate1Picker} name="Change Date" /> : null}
        </>
    )
}

const styles = StyleSheet.create({
    headerText: {
        color: '#F1F1F1',
        fontSize: 28,
        fontFamily: 'Poppins-SemiBold'
    }
});

export default Gallery