import { Button, StyleSheet, Text, TouchableOpacity, View } from "react-native"
// import { useGlobalState } from "../Context";
import { gridArea } from "./layoutHelpers";
import { useGlobalState } from "./Context";
import { useUniversalState } from "../Context";

import EcoCloudUpload from './assets/icons/EcoCloudUpload.svg';
import EcoExport from './assets/icons/EcoExport.svg';
import EcoGallery from './assets/icons/EcoGallery.svg';
import EcoMap from './assets/icons/EcoMap.svg';



const MainNav = () => {
    const {setOmnibarSelectionState, leaving, setLeaving, setUploadProjectID} = useGlobalState()
    const {setAppState, setProjectID} = useUniversalState()
//   const {
//     setShowCreatePage,
//   } = useGlobalState();
  return (
    <>
      {leaving 
      ? <View style={{...gridArea(844, 9, [360, 1, 484, 8]), backgroundColor: "1E1E1E"}}>
        <Text style={{fontFamily: 'Poppins-SemiBold', fontSize: 16, color: '#F1F1F1'}}>Leave EcoSnap</Text>
        <Text style={{fontFamily: 'Poppins', fontSize: 13, color: '#F1F1F1'}}>
          Are you sure you want to leave<Text style={{fontWeight: 'bold'}}> EcoSnap</Text>? You will return to <Text style={{fontWeight: 'bold'}}>EcoSphere</Text>.
        </Text>
        <View>
          <Button title="Cancel" onPress={() => setLeaving(false)} />
          <Button title="Leave" onPress={() => {
            setAppState(0);
            setProjectID("")
          }} />
        </View>
      </View>
      : null}
      <View style={{...gridArea(844, 9, [735, 0, 844, 9]), ...styles.mainNavBar}}>
        <View style={{...gridArea(844, 9, [0, 1, 844, 2]), justifyContent: 'center'}}>
          <TouchableOpacity style={{alignItems: 'center'}} onPress={() => {setUploadProjectID(""); setOmnibarSelectionState("upload")}}>
            <EcoCloudUpload width={22} style={{marginBottom: 8}}/>
            <Text style={{color: '#F1F1F1'}}>Upload</Text>
          </TouchableOpacity>
        </View>
        <View style={{...gridArea(844, 9, [0, 3, 844, 4]), justifyContent: 'center'}}>
          <TouchableOpacity style={{alignItems: 'center'}} onPress={() => {setUploadProjectID(""); setOmnibarSelectionState("gallery")}}>
            <EcoGallery width={22} style={{marginBottom: 8}}/>
            <Text style={{color: '#5A5A5A'}}>Gallery</Text>
          </TouchableOpacity>
        </View>
        <View style={{...gridArea(844, 9, [0, 5, 844, 6]), justifyContent: 'center'}}>
          <TouchableOpacity style={{alignItems: 'center'}} onPress={() => {setUploadProjectID(""); setOmnibarSelectionState("map")}}>
            <EcoMap width={22} style={{marginBottom: 8}}/>
            <Text style={{color: '#5A5A5A'}}>Map</Text>
          </TouchableOpacity>
        </View>
        <View style={{...gridArea(844, 9, [0, 7, 844, 8]), justifyContent: 'center'}}>
          <TouchableOpacity style={{alignItems: 'center'}} onPress={() => {setUploadProjectID(""); setOmnibarSelectionState("export")}}>
            <EcoExport width={22} style={{marginBottom: 8}}/>
            <Text style={{color: '#5A5A5A'}}>Export</Text>
          </TouchableOpacity>
        </View>
      </View>
    </>
  )
}

const styles = StyleSheet.create({
  project: {
    height: 100,
    margin: 10,
    marginTop: 50,
    borderWidth: 1,
    padding: 10,
  },
  assetButtonContainer: {
    display: "flex",
    flexDirection: "row"
  },
  page: {
    overflow: "auto",
    flex: .9,
    paddingTop: 40 
  },
  mainNavBar: {
    borderRadius: 14,
    zIndex: 2,
    backgroundColor: '#2A2A2A',
    display: "flex",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
});

export default MainNav