import { Pressable, Text, TouchableOpacity, View, Image } from "react-native";
import { useUniversalState } from "../../../../../../Context";
import EcoBack from '../../../../../assets/icons/EcoBack.svg';
import EcoMore from '../../../../../assets/icons/EcoMore.svg';
import { useGlobalState } from "../../../../../Context";
import ImageLoader from "../../../../../../universalComponents/ImageLoader";
import SvgButton from "../../../../../../ecoUI/SvgButton";

const DocPreview = ({useArchiveHelpers}) => {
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
    archiveState, setArchiveState,
    showDropdown, setShowDropdown,
		docItems, setDocItems,
    selectedDocItem, setSelectedDocItem,
    restoringDocItem, setRestoringDocItem,
    deletingDocItem, setDeletingDocItem,
    deletingAllDocItems, setDeletingAllDocItems,
    showDocOptions, setShowDocOptions,
    showDocPreview, setShowDocPreview,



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
        backgroundColor: "#171717",
        zIndex: 10,
      }}
    >
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          marginLeft: getResponsiveWidth(16),
          marginTop: getResponsiveHeight(84),
          justifyContent: "space-between",
        }}
      >
        <View style={{
          flexDirection: "row",
          alignItems: "center",
        }}>
          <SvgButton
            style={{
              marginRight: getResponsiveWidth(20),
            }}
            onPress={() => {setShowDocPreview(false)}}
          >
            <EcoBack height={getResponsiveHeight(18)} width={getResponsiveWidth(11)}/>
          </SvgButton>
          <Text
            style={{
              fontSize: getResponsiveHeight(18),
              color: "#F1F1F1",
              fontFamily: "Poppins-SemiBold",
            }}
          >
            {selectedDocItem.formName}
          </Text>
        </View>

        <SvgButton
          style={{
            width: getResponsiveWidth(40),
            height: getResponsiveHeight(40),
            // position: "absolute",
            // right: getResponsiveWidth(2),
            // top: getResponsiveHeight(89),
            justifyContent: "center",
            alignItems: "center",
          }}
          onPress={() => {
            setShowDocOptions(true);
          }}
        >
          <EcoMore />
        </SvgButton>
      </View>
      <Text
        style={{
          marginLeft: getResponsiveWidth(16),
          marginTop: getResponsiveHeight(36),
          fontSize: getResponsiveHeight(13),
          color: "#EDEDED",
          fontFamily: "Poppins-Regular",
        }}
      >
        {Math.floor(30 - (Date.now()/1000 - selectedDocItem.archivedAt) / 86400)} days remaining
      </Text>
      <View 
        style={{
          height: 1,
          backgroundColor: "#CCCCCC",
          opacity: 0.24,
          marginTop: getResponsiveHeight(20),
        }}
      />
      <View
        style={{
          paddingHorizontal: getResponsiveWidth(16),
          marginTop: getResponsiveHeight(24),
          
        }}
      >
				{!selectedDocItem.image && <View 
					style={{
						width: getResponsiveWidth(358),
						height: getResponsiveHeight(463),
						backgroundColor: '#F1F1F1',
						marginRight: getResponsiveWidth(16),
					}}
				/>}

				{selectedDocItem.image && <Image
					style={{
						maxWidth: getResponsiveWidth(358),
            aspectRatio: selectedDocItem.width / selectedDocItem.height,
						marginRight: getResponsiveWidth(16),
					}}
					source={{uri: selectedDocItem.image}}
				/>}
      </View>
    </View>
  );
}

export default DocPreview;