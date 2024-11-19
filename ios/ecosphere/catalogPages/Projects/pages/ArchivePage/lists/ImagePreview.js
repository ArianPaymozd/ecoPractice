import { Pressable, Text, TouchableOpacity, View } from "react-native";
import { useUniversalState } from "../../../../../../Context";
import EcoBack from '../../../../../assets/icons/EcoBack.svg';
import EcoMore from '../../../../../assets/icons/EcoMore.svg';
import { useGlobalState } from "../../../../../Context";
import ImageLoader from "../../../../../../universalComponents/ImageLoader";

const ImagePreview = ({useArchiveHelpers}) => {
  const {
    getResponsiveHeight,
    getResponsiveWidth,
    deviceHeight,
    deviceWidth,
    projects
  } = useUniversalState();

  const {
    setShowMainNav
  } = useGlobalState()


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
    deletingSnapItem, setDeletingSnapItem,
    restoringSnapItem, setRestoringSnapItem,
    showImagePreview, setShowImagePreview,



    dirs,



    handleFillList

  } = useArchiveHelpers;

  
  return (
    <View
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        height: deviceHeight,
        width: deviceWidth,
        backgroundColor: "#1E1E1E",
        zIndex: 10,
      }}
    >
      <TouchableOpacity
        style={{
          justifyContent: "center",
          alignItems: "center",
          width: getResponsiveWidth(32),
          height: getResponsiveHeight(17),
          position: "absolute",
          right: getResponsiveWidth(2),
          top: getResponsiveHeight(89),
        }}
        onPress={() => {
          setShowSnapOptions(true);
        }}
      >
        <EcoMore />
      </TouchableOpacity>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          marginLeft: getResponsiveWidth(16),
          marginTop: getResponsiveHeight(84),
        }}
      >
        <TouchableOpacity
          style={{
            marginRight: getResponsiveWidth(20),
          }}
          onPress={() => {setShowImagePreview(false)}}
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
          {selectedSnapItem.stationName}
        </Text>
      </View>
      <Text
        style={{
          marginLeft: getResponsiveWidth(16),
          marginTop: getResponsiveHeight(36),
          fontSize: getResponsiveHeight(14),
          color: "#EDEDED",
          fontFamily: "Poppins-Regular",
        }}
      >
        {Math.floor(30 - (Date.now()/1000 - selectedSnapItem.archivedAt) / 86400)} days remaining
      </Text>
      <View 
        style={{
          height: 1,
          backgroundColor: "#CCCCCC",
          opacity: 0.24,
          marginTop: getResponsiveHeight(24),
        }}
      />
      <View
        style={{
          paddingHorizontal: getResponsiveWidth(16),
          marginTop: getResponsiveHeight(24),
        }}
      >
        <Text
          style={{
            marginTop: getResponsiveHeight(8),
            fontSize: getResponsiveHeight(14),
            color: '#CCCCCC',
            fontFamily: 'Poppins-Regular',
          }}
        >
          Photo Date: <Text style={{color: "#EDEDED", fontFamily: "Poppins-Medium"}}>{selectedSnapItem.date}</Text>
        </Text>
        <Text
          style={{
            marginTop: getResponsiveHeight(16),
            fontSize: getResponsiveHeight(14),
            color: '#CCCCCC',
            fontFamily: 'Poppins-Regular',
          }}
        >
          Direction: <Text style={{color: "#EDEDED", fontFamily: "Poppins-Medium"}}>{dirs.find(i => i.value === selectedSnapItem.dir).label}</Text>
        </Text>
        <ImageLoader
          style={{ height: getResponsiveHeight(159), width: getResponsiveWidth(358), borderRadius: 7, marginTop: getResponsiveHeight(28) }}
          img={selectedSnapItem.imageLink}
        />
      </View>
    </View>
  );
}

export default ImagePreview;