import { Text, TouchableOpacity, View } from "react-native";
import EcoMore from '../../../../../assets/icons/EcoMore.svg';
import { useUniversalState } from "../../../../../../Context";
import SvgButton from "../../../../../../ecoUI/SvgButton";

const ProjectList = ({useArchiveHelpers}) => {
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



    handleFillList,
    handleDeleteProject,

  } = useArchiveHelpers;

  
  return (
    <>
      {
        projects.filter((project) => project.archived === true && project.DELETE_ME !== true).map((project) => {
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
                  setSelectedProject(project);
                  setShowProjectOptions(true);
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
                {project.projectName}
              </Text>
              <Text
                style={{
                  fontSize: getResponsiveHeight(12),
                  color: "#EDEDED",
                  marginTop: getResponsiveHeight(28),
                  fontFamily: "Poppins-Italic",
                }}
              >

                {Math.floor(30 - (Date.now()/1000 - project.archivedAt) / 86400)} days remaining
                
              </Text>
            </View>
          )
        })
      }
    </>
  );
}

export default ProjectList;