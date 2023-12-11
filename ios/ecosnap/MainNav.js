import { Button, StyleSheet, Text, TouchableOpacity, View } from "react-native"
// import { useGlobalState } from "../Context";
import { gridArea } from "./layoutHelpers";
import { useGlobalState } from "./Context";
import { useUniversalState } from "../Context";


const MainNav = () => {
    const {setOmnibarSelectionState, leaving, setLeaving, setUploadProjectID} = useGlobalState()
    const {setAppState, setProjectID} = useUniversalState()
//   const {
//     setShowCreatePage,
//   } = useGlobalState();
  return (
    <>

      {leaving 
        ? <View style={{...gridArea(844, 9, [360, 1, 484, 8]), backgroundColor: "gray"}}>
          <Text>
            Are you sure you want to leave EcoSnap? You will return to EcoSphere.
          </Text>
          <Button title="Cancel" onPress={() => setLeaving(false)} />
          <Button title="Leave" onPress={() => {
            setAppState(0);
            setProjectID("")
          }} />
          </View>
        : null
      }
      <View style={styles.mainNav}>
        <Button title="Upload" onPress={() => {setUploadProjectID(""); setOmnibarSelectionState("upload")}} />
        <Button title="Gallery" onPress={() => {setUploadProjectID(""); setOmnibarSelectionState("gallery")}}/>
        <Button title="Map" onPress={() => {setUploadProjectID(""); setOmnibarSelectionState("map")}}/>
        <Button title="Export" onPress={() => {setUploadProjectID(""); setOmnibarSelectionState("export")}}/>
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
  mainNav: {
    ...gridArea(40, 9, [37, 0, 41, 9]),
    // position: "relative",
    // bottom: 0,
    // left: 0,
    borderWidth: 1,
    // flex: .1,
    zIndex: 2,
    backgroundColor: "gray",
    display: "flex",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
});

export default MainNav