import { Text, TouchableOpacity, View } from "react-native";
import SlideUp from "../../../../../../../universalComponents/SlideUp";
import EcoTrashcan from '../../../../../../assets/icons/EcoTrashcan.svg';
import EcoRestore from '../../../../../../assets/icons/EcoRestore.svg';
import { useUniversalState } from "../../../../../../../Context";

const ProjectOptions = ({useArchiveHelpers}) => {
  const {
    getResponsiveHeight,
    getResponsiveWidth,
  } = useUniversalState();

  const {
    selectedProject,
    setShowProjectOptions,
    setRestoringProject,
    setDeletingProject,

  } = useArchiveHelpers
  return (
    <SlideUp padding={true} toggler={() => {setShowProjectOptions(false)}} zIndex={40}>
      <Text
        style={{
          marginTop: getResponsiveHeight(27),
          fontSize: getResponsiveHeight(16),
          color: '#F1F1F1',
          fontFamily: 'Poppins-Medium',
        }}
      >
        {selectedProject.projectName}
      </Text>
      <Text
        style={{
          marginTop: getResponsiveHeight(4),
          fontSize: getResponsiveHeight(13),
          color: '#CCCCCC',
          fontFamily: 'Poppins-Italic',
        }}
      >
        {Math.floor(30 - (Date.now()/1000 - selectedProject.archivedAt) / 86400)} days remaining
      </Text>
      <View 
        style={{
          height: 1,
          marginTop: getResponsiveHeight(16),
          backgroundColor: "#5A5A5A"
        }}
      />
      <TouchableOpacity
        style={{
          marginTop: getResponsiveHeight(24),
          flexDirection: 'row',
          alignItems: 'center',
        }}
        onPress={() => {setShowProjectOptions(false); setRestoringProject(true)}}
      >
        <EcoRestore height={getResponsiveHeight(21)} />
        <Text
          style={{
            marginLeft: getResponsiveWidth(21),
            fontSize: getResponsiveHeight(15),
            color: '#F1F1F1',
            fontFamily: 'Poppins-Medium',
          }}
        >
          Restore Project
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={{
          marginTop: getResponsiveHeight(28),
          marginBottom: getResponsiveHeight(56),
          flexDirection: 'row',
          alignItems: 'center',
        }}
        onPress={() => {setShowProjectOptions(false); setDeletingProject(true)}}
      >
        <EcoTrashcan height={getResponsiveHeight(18)} />
        <Text
          style={{
            marginLeft: getResponsiveWidth(24),
            fontSize: getResponsiveHeight(15),
            color: '#F1F1F1',
            fontFamily: 'Poppins-Medium',
          }}
        >
          Delete Forever
        </Text>
      </TouchableOpacity>
    </SlideUp>
  )
}

export default ProjectOptions;