import { Text, TouchableOpacity, View } from "react-native";
import SlideUp from "../../../../../../../universalComponents/SlideUp";
import EcoTrashcan from '../../../../../../assets/icons/EcoTrashcan.svg';
import EcoRestore from '../../../../../../assets/icons/EcoRestore.svg';
import { useUniversalState } from "../../../../../../../Context";

const SnapOptions = ({useArchiveHelpers}) => {
  const {
    getResponsiveHeight,
    getResponsiveWidth,
  } = useUniversalState();

  const {
    setRestoringProject,
    setDeletingProject,
    selectedSnapItem,
    setShowSnapOptions,
    deletingSnapItem, setDeletingSnapItem,
    restoringSnapItem, setRestoringSnapItem,

  } = useArchiveHelpers
  return (
    <SlideUp padding={true} toggler={() => {setShowSnapOptions(false)}} zIndex={15}>
      <Text
        style={{
          marginTop: getResponsiveHeight(27),
          fontSize: getResponsiveHeight(16),
          color: '#F1F1F1',
          fontFamily: 'Poppins-Medium',
        }}
      >
        {selectedSnapItem.stationName}
      </Text>
      <Text
        style={{
          marginTop: getResponsiveHeight(4),
          fontSize: getResponsiveHeight(13),
          color: '#CCCCCC',
          fontFamily: 'Poppins-Italic',
        }}
      >
        {Math.floor(30 - (Date.now()/1000 - selectedSnapItem.archivedAt) / 86400)} days remaining
      </Text>
      <View 
        style={{
          height: 1,
          marginTop: getResponsiveHeight(16),
          backgroundColor: "#5A5A5A"
        }}
      />
      <Text
        style={{
          marginTop: getResponsiveHeight(16),
          fontSize: getResponsiveHeight(13),
          color: '#CCCCCC',
          fontFamily: 'Poppins-Regular',
        }}
      >
        Project Name: <Text style={{color: "#EDEDED", fontFamily: "Poppins-Medium"}}>{selectedSnapItem.projectName}</Text>
      </Text>
      <Text
        style={{
          marginTop: getResponsiveHeight(8),
          fontSize: getResponsiveHeight(13),
          color: '#CCCCCC',
          fontFamily: 'Poppins-Regular',
        }}
      >
        Asset Type: <Text style={{color: "#EDEDED", fontFamily: "Poppins-Medium"}}>{selectedSnapItem.type}</Text>
      </Text>
      {(selectedSnapItem.type === "Individual Photo" || selectedSnapItem.type === "Photo Set") && <Text
        style={{
          marginTop: getResponsiveHeight(8),
          fontSize: getResponsiveHeight(13),
          color: '#CCCCCC',
          fontFamily: 'Poppins-Regular',
        }}
      >
        Date: <Text style={{color: "#EDEDED", fontFamily: "Poppins-Medium"}}>{selectedSnapItem.date}</Text>
      </Text>}
      {selectedSnapItem.type === "Individual Photo" && <Text
        style={{
          marginTop: getResponsiveHeight(8),
          fontSize: getResponsiveHeight(13),
          color: '#CCCCCC',
          fontFamily: 'Poppins-Regular',
        }}
      >
        Direction: <Text style={{color: "#EDEDED", fontFamily: "Poppins-Medium"}}>{selectedSnapItem.dir}</Text>
      </Text>}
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
        onPress={() => {setShowSnapOptions(false); setRestoringSnapItem(true)}}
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
          Restore {selectedSnapItem.type}
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={{
          marginTop: getResponsiveHeight(28),
          marginBottom: getResponsiveHeight(56),
          flexDirection: 'row',
          alignItems: 'center',
        }}
        onPress={() => {setShowSnapOptions(false); setDeletingSnapItem(true)}}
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

export default SnapOptions;