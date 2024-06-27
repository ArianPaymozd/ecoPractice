import { Pressable, Text, TouchableOpacity, View } from "react-native";
import useArchiveHelpers from "./useArchiveHelpers";
import { useUniversalState } from "../../../../../Context";
import EcoBack from '../../../../assets/icons/EcoBack.svg';
import EcoMore from '../../../../assets/icons/EcoMore.svg';
import EcoDropDownArrow from '../../../../assets/icons/EcoDropDownArrow.svg';
import { ScrollView } from "react-native-gesture-handler";
import { get } from "react-native/Libraries/TurboModule/TurboModuleRegistry";
import ProjectOptions from "./popups/Options/ProjectOptions";
import ProjectRestore from "./popups/Restore/ProjectRestore";
import ProjectDelete from "./popups/Delete/ProjectDelete";

const ArchivePage = ({useProjectHelpers}) => {
  const {
    getResponsiveHeight,
    getResponsiveWidth,
    deviceHeight,
    deviceWidth,
    projects
  } = useUniversalState();

  const helpers = useArchiveHelpers();

  const {
    showProjectOptions, setShowProjectOptions,
    selectedProject, setSelectedProject,
    restoringProject, setRestoringProject,
    deletingProject, setDeletingProject,

  } = helpers;

  const {
    
  } = useProjectHelpers;

  
  return (
    <View
      style={{
        height: deviceHeight,
        width: deviceWidth,
        backgroundColor: "#1E1E1E",
        zIndex: 10,
      }}
    >
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          marginLeft: getResponsiveWidth(16),
          marginTop: getResponsiveHeight(82),
        }}
      >
        <TouchableOpacity
          style={{
            marginRight: getResponsiveWidth(20),
          }}
        >
          <EcoBack height={getResponsiveHeight(18)} width={getResponsiveWidth(11)}/>
        </TouchableOpacity>
        <Text
          style={{
            fontSize: getResponsiveHeight(21),
            color: "#F1F1F1",
            fontFamily: "Poppins-SemiBold",
          }}
        >
          Archive
        </Text>
      </View>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          marginLeft: getResponsiveWidth(46),
          marginTop: getResponsiveHeight(9),
        }}
      >
        <Text
          style={{
            fontSize: getResponsiveHeight(13),
            color: "#F1F1F1",
            fontFamily: "Poppins-Medium",
            marginRight: getResponsiveWidth(10),
          }}
        >
          Projects
        </Text>
        <EcoDropDownArrow height={getResponsiveHeight(8)} width={getResponsiveWidth(14)}/>
      </View>
      <Text
        style={{
          marginLeft: getResponsiveWidth(16),
          marginTop: getResponsiveHeight(52),
          fontSize: getResponsiveHeight(14),
          color: "#EDEDED",
        }}
      >
        Projects are permanently deleted after 30 days.
      </Text>
      <View 
        style={{
          height: 1,
          backgroundColor: "#CCCCCC",
          opacity: 0.24,
          marginTop: getResponsiveHeight(24),
        }}
      />
      <ScrollView>
        <Pressable>
          {
            projects.filter((project) => project.archived === true).map((project) => {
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
                      setSelectedProject(project);
                      setShowProjectOptions(true);
                    }}
                  >
                    <EcoMore />
                  </TouchableOpacity>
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
                      marginTop: getResponsiveHeight(8),
                      fontFamily: "Poppins-Italic",
                    }}
                  >
                    28 days remaining
                  </Text>
                </View>
              )
            })
          }
        </Pressable>
      </ScrollView>
      {
        showProjectOptions && <ProjectOptions useArchiveHelpers={helpers} />
      }
      {
        restoringProject && <ProjectRestore useArchiveHelpers={helpers} />
      }
      {
        deletingProject && <ProjectDelete useArchiveHelpers={helpers} />
      }
    </View>
  );
}

export default ArchivePage;