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
import Picker from "../../../../../universalComponents/Picker";
import ProjectList from "./lists/ProjectList";
import SnapList from "./lists/SnapList";
import DocList from "./lists/DocList";
import DocPreview from "./lists/DocPreview";
import SnapOptions from "./popups/Options/SnapOptions";
import SnapRestore from "./popups/Restore/SnapRestore";
import SnapDelete from "./popups/Delete/SnapDelete";
import DocDelete from "./popups/Delete/DocDelete";
import DocOptions from "./popups/Options/DocOptions";
import DocRestore from "./popups/Restore/DocRestore";
import { useGlobalState } from "../../../../Context";
import ImagePreview from "./lists/ImagePreview";
import { useDispatch } from "react-redux";
import { closeArchive } from "../../../../slices/projectRenderSlice";
import SvgButton from "../../../../../ecoUI/SvgButton";

const ArchivePage = ({useProjectHelpers, useCatalogHelpers}) => {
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

  const helpers = useArchiveHelpers({useCatalogHelpers, useProjectHelpers});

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
    docItems, setDocItems,
    selectedDocItem, setSelectedDocItem,
    restoringDocItem, setRestoringDocItem,
    deletingDocItem, setDeletingDocItem,
    deletingAllDocItems, setDeletingAllDocItems,
    showDocOptions, setShowDocOptions,
    showDocPreview, setShowDocPreview,



    handleFillList

  } = helpers;

  const dispatch = useDispatch();
  
  return (
    <View
      style={{
        height: deviceHeight,
        width: deviceWidth,
        backgroundColor: "#171717",
        zIndex: 10,
        position: "absolute",
      }}
    >
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          marginLeft: getResponsiveWidth(16),
          marginTop: getResponsiveHeight(60),
        }}
      >
        <SvgButton
          style={{
            marginRight: getResponsiveWidth(20),
          }}
          onPress={() => {dispatch(closeArchive()); setShowMainNav(true)}}
        >
          <EcoBack height={getResponsiveHeight(18)} width={getResponsiveWidth(11)}/>
        </SvgButton>
        <Text
          style={{
            fontSize: getResponsiveHeight(20),
            color: "#F1F1F1",
            fontFamily: "Poppins-SemiBold",
          }}
        >
          Archive
        </Text>
      </View>
      <TouchableOpacity
        style={{
          flexDirection: "row",
          alignItems: "center",
          alignSelf: "flex-start",
          marginLeft: getResponsiveWidth(46),
          marginTop: getResponsiveHeight(9),
        }}
        onPress={() => setShowDropdown(true)}
        hitSlop={{top: getResponsiveHeight(10), bottom: getResponsiveHeight(10), right: getResponsiveHeight(10)}}
      >
        <Text
          style={{
            fontSize: getResponsiveHeight(13),
            color: "#F1F1F1",
            fontFamily: "Poppins-Medium",
            marginRight: getResponsiveWidth(10),
          }}
        >
          {/* {
            archiveState === "ecoSphere" ? "Projects" 
            : archiveState === 'ecoSnap' ? "Photo Stations, Sets, Individual Photos" 
            : "Templates"
          } */}

          {
            archiveState === "ecoSphere" ? "EcoSphere" 
            : archiveState === 'ecoSnap' ? "EcoSnap" 
            : "EcoDocs"
          }

        </Text>
        <EcoDropDownArrow height={getResponsiveHeight(8)} width={getResponsiveWidth(14)}/>
      </TouchableOpacity>
      <Text
        style={{
          marginLeft: getResponsiveWidth(16),
          marginTop: getResponsiveHeight(52),
          fontSize: getResponsiveHeight(14),
          color: "#EDEDED",
          fontFamily: "Poppins-Regular",
        }}
      >
        {archiveState === "ecoSphere" ? "Projects " : archiveState === "ecoSnap" ? "Photo stations, sets, and individual photos " : "Templates "}
        
        are permanently deleted after 30 days.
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
            archiveState === "ecoSphere" ? <ProjectList useArchiveHelpers={helpers} /> 
            : archiveState === 'ecoSnap' ? <SnapList useArchiveHelpers={helpers} /> 
            : <DocList useArchiveHelpers={helpers} />
          }
        </Pressable>
      </ScrollView>
      {
        showProjectOptions && <ProjectOptions useArchiveHelpers={helpers} />
      }
      {
        showSnapOptions && <SnapOptions useArchiveHelpers={helpers} />
      }
      {
        restoringProject && <ProjectRestore useArchiveHelpers={helpers} />
      }
      {
        deletingProject && <ProjectDelete useArchiveHelpers={helpers} />
      }
      {
        restoringSnapItem && <SnapRestore useArchiveHelpers={helpers} />
      }
      {
        deletingSnapItem && <SnapDelete useArchiveHelpers={helpers} />
      }
      {
        showImagePreview && <ImagePreview useArchiveHelpers={helpers} />
      }
      {
        showDocOptions && <DocOptions useArchiveHelpers={helpers} />
      }
      {
        restoringDocItem && <DocRestore useArchiveHelpers={helpers} />
      }
      {
        deletingDocItem && <DocDelete useArchiveHelpers={helpers} />
      }
      {
        showDocPreview && <DocPreview useArchiveHelpers={helpers} />
      }
      {
        showDropdown && 
          <Picker
            toggler={() => setShowDropdown(false)}
            set={handleFillList}
            selected={archiveState}
            name='Select items to view'
            items={[
              { label: 'Projects', value: 'ecoSphere' },
              { label: 'EcoSnap - Photo Stations, Sets, Individual Photos', value: 'ecoSnap' },
              { label: 'EcoDocs - Templates', value: 'ecoDocs' },
            ]}
          />
      }
    </View>
  );
}

export default ArchivePage;