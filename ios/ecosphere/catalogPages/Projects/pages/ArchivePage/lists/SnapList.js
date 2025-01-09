import { Text, TouchableOpacity, View } from "react-native";
import EcoMore from '../../../../../assets/icons/EcoMore.svg';
import EcoContinue from '../../../../../assets/icons/EcoContinue.svg';
import { useUniversalState } from "../../../../../../Context";
import SvgButton from "../../../../../../ecoUI/SvgButton";

const SnapList = ({useArchiveHelpers}) => {
  const {
    getResponsiveHeight,
    getResponsiveWidth,
    deviceHeight,
    deviceWidth,
    projects
  } = useUniversalState();


  const {
    showProjectOptions, setShowProjectOptions,
    selectedProject, setSelectedProject,
    restoringProject, setRestoringProject,
    deletingProject, setDeletingProject,
    snapItems, setSnapItems,
    archiveState, setArchiveState,
    showDropdown, setShowDropdown,
    selectedSnapItem, setSelectedSnapItem,
    showSnapOptions, setShowSnapOptions,
    showImagePreview, setShowImagePreview,



    handleFillList

  } = useArchiveHelpers;

  
  return (
    <>
      {
        snapItems.stations.map((station) => {
          station.type = "Photo Station";
          return (
            <View
              style={{
                position: "relative",
                padding: getResponsiveWidth(16),
                borderBottomWidth: 1,
                borderColor: "rgba(204, 204, 204, 0.24)"
              }}
            >
              <SvgButton
                style={{
                  justifyContent: "center",
                  alignItems: "center",
                  right: getResponsiveWidth(16),
                  height: getResponsiveHeight(17),
                  position: "absolute",
                  top: getResponsiveHeight(20),
                }}
                onPress={() => {
                  setSelectedSnapItem(station);
                  setShowSnapOptions(true);
                }}
              >
                <EcoMore />
              </SvgButton>
              <Text
                style={{
                  fontSize: getResponsiveHeight(15),
                  width: getResponsiveWidth(334),
                  color: "#F1F1F1",
                  fontFamily: "Poppins-SemiBold",
                }}
              >
                {station.stationName}
              </Text>
              <Text
                style={{
                  fontSize: getResponsiveHeight(12),
                  color: "#EDEDED",
                  marginTop: getResponsiveHeight(8),
                  fontFamily: "Poppins-Italic",
                }}
              >
                {station.projectName}
              </Text>
              <Text
                style={{
                  fontSize: getResponsiveHeight(14),
                  color: "#F1F1F1",
                  marginTop: getResponsiveHeight(28),
                  fontFamily: "Poppins-SemiBold",
                }}
              >
                {station.oneOff === true ? "Individual Photo" : "Photo Station"}
              </Text>
              <Text
                style={{
                  fontSize: getResponsiveHeight(12),
                  color: "#EDEDED",
                  marginTop: getResponsiveHeight(8),
                  fontFamily: "Poppins-Italic",
                }}
              >
                {Math.floor(30 - (Date.now()/1000 - station.archivedAt) / 86400)} days remaining
              </Text>
            </View>
          )
        })
      }
      {
        snapItems.images.filter(img => !snapItems.stations.some(station => station.stationID === img.stationID)).map((image) => {
          image.projectName = projects.find(project => project.projectID === image.projectID).projectName;
          image.type = "Individual Photo";
          return (
            <View
              style={{
                position: "relative",
                padding: getResponsiveWidth(16),
                borderBottomWidth: 1,
                borderColor: "rgba(204, 204, 204, 0.24)"
              }}
            >
              <TouchableOpacity
                style={{
                  justifyContent: "center",
                  alignItems: "center",
                  width: getResponsiveWidth(32),
                  height: getResponsiveHeight(17),
                  position: "absolute",
                  right: 0,
                  top: getResponsiveHeight(20),
                }}
                onPress={() => {
                  setSelectedSnapItem(image);
                  setShowSnapOptions(true);
                }}
              >
                <EcoMore />
              </TouchableOpacity>
              <TouchableOpacity
                style={{
                  justifyContent: "center",
                  alignItems: "center",
                  width: getResponsiveWidth(32),
                  height: getResponsiveHeight(17),
                  position: "absolute",
                  right: 0,
                  bottom: getResponsiveHeight(20),
                }}
                onPress={() => {
                  setSelectedSnapItem(image);
                  setShowImagePreview(true);
                }}
              >
                <EcoContinue />
              </TouchableOpacity>
              <Text
                style={{
                  fontSize: getResponsiveHeight(15),
                  width: getResponsiveWidth(334),
                  color: "#F1F1F1",
                  fontFamily: "Poppins-SemiBold",
                }}
              >
                {image.stationName}
              </Text>
              <Text
                style={{
                  fontSize: getResponsiveHeight(12),
                  color: "#EDEDED",
                  marginTop: getResponsiveHeight(8),
                  fontFamily: "Poppins-Italic",
                }}
              >
                {image.projectName}
              </Text>
              <Text
                style={{
                  fontSize: getResponsiveHeight(14),
                  color: "#F1F1F1",
                  marginTop: getResponsiveHeight(28),
                  fontFamily: "Poppins-SemiBold",
                }}
              >
                Individual Photo
              </Text>
              <Text
                style={{
                  fontSize: getResponsiveHeight(12),
                  color: "#EDEDED",
                  marginTop: getResponsiveHeight(8),
                  fontFamily: "Poppins-Italic",
                }}
              >
                {Math.floor(30 - (Date.now()/1000 - image.archivedAt) / 86400)} days remaining
              </Text>
            </View>
          )
        })
      }
    </>
  );
}

export default SnapList;