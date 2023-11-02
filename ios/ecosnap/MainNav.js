import { Button, StyleSheet, Text, TouchableOpacity, View } from "react-native"
import AppStyles from "../ecosphere/sass/App.scss"
// import { useGlobalState } from "../Context";
import { gridArea } from "./layoutHelpers";
import { useGlobalState } from "./Context";


const MainNav = () => {
    const {setOmnibarSelectionState} = useGlobalState()
//   const {
//     setShowCreatePage,
//   } = useGlobalState();
  return (
    <View style={styles.mainNav}>
      <Button title="Upload" onPress={() => setOmnibarSelectionState("upload")} />
      <Button title="Gallery" onPress={() => setOmnibarSelectionState("gallery")}/>
      <Button title="Map" onPress={() => setOmnibarSelectionState("map")}/>
      <Button title="Export" onPress={() => setOmnibarSelectionState("export")}/>
    </View>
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