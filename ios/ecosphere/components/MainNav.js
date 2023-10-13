import { Button, StyleSheet, Text, TouchableOpacity, View } from "react-native"
import AppStyles from "../sass/App.scss"
import { useGlobalState } from "../Context";
import { gridArea } from "../helpers/layoutHelpers";


const MainNav = ({setOmnibarSelectionState}) => {
  const {
    setShowCreatePage,
  } = useGlobalState();
  return (
    <View style={styles.mainNav}>
      <TouchableOpacity style={AppStyles.addProjectButton} onPress={() => setShowCreatePage(prev => !prev)}><Text style={{color: "white", fontSize: 40, height: 54}}>+</Text></TouchableOpacity>
      <Button title="Projects" onPress={() => setOmnibarSelectionState("projects")} />
      <Button title="Org" onPress={() => setOmnibarSelectionState("org")} />
      <Button title="Alerts" onPress={() => setOmnibarSelectionState("alerts")} />
      <Button title="Settings" onPress={() => setOmnibarSelectionState("settings")} />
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