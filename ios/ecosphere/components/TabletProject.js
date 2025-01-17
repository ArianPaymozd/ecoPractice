import { useState } from 'react';
import { useGlobalState } from '../Context';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useUniversalState } from '../../Context';

import EcoMore from '../assets/icons/EcoMore.svg';
import { get } from 'react-native/Libraries/TurboModule/TurboModuleRegistry';
import { useDispatch } from 'react-redux';
import { startBuffering, stopBuffering } from '../../slices/globalValuesSlice';
import { replaceProjectClient, replaceProjectID } from '../../slices/globalDataSlice';

const TabletProject = ({ projectName, projectID, projObj, showMore = false, idx }) => {
  const { getProjectStations, setIsModalVisible, setModalProjectID, setShowMainNav, listView, getProjectDocs } = useGlobalState();
  const { updateStations, getResponsiveTabletHeight, getResponsiveTabletWidth } = useUniversalState();
  const [lines, setLines] = useState(1);

  const dispatch = useDispatch();
  
  const handleButtonClick = () => {
    setIsModalVisible(true);
    setModalProjectID(projectID);
    setShowMainNav(false);
  };

  const handleSelectedProject = async (projectID) => {
    dispatch(startBuffering());
    dispatch(replaceProjectID(projectID));
    dispatch(replaceProjectClient(projObj.projectClient));
    await updateStations(projectID);
    await getProjectStations(projectID);
    await getProjectDocs(projectID)
    dispatch(stopBuffering());
  };
  
  return <TouchableOpacity onPress={() => handleSelectedProject(projectID)}>
    <View 
      style={{
        backgroundColor: 'rgba(90, 90, 90, 0.48)',
        borderRadius: 7, paddingLeft: getResponsiveTabletWidth(16),
        width: getResponsiveTabletWidth(348),
        height: getResponsiveTabletHeight(136),
        marginLeft: idx % 2 === 0 ? getResponsiveTabletWidth(0) : getResponsiveTabletWidth(84),
      }}
    >
      <View>
        <View
          style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: getResponsiveTabletHeight(16) }}
        >
          <Text
            numberOfLines={3}
            style={{ 
              fontSize: getResponsiveTabletHeight(15), 
              fontFamily: 'Poppins-SemiBold',
              width: getResponsiveTabletWidth(121),
              color: "#F1F1F1"
            }}
            onTextLayout={({ nativeEvent: { lines } }) => {
              setLines(lines.length);
            }}
          >
            {projectName}
          </Text>
          {showMore && (
            <TouchableOpacity
              hitSlop={{ top: 10, bottom: 10}}
              onPress={handleButtonClick}
              style={{ width: getResponsiveTabletWidth(30), height: getResponsiveTabletHeight(25), justifyContent: 'center', alignItems: 'center' }}
            >
              <EcoMore 
                height={getResponsiveTabletHeight(20)}
                width={getResponsiveTabletWidth(4)}
              />
            </TouchableOpacity>
          )}
        </View>
        <View
          style={{
            marginTop:
              lines === 1 ? getResponsiveTabletHeight(36)
              : lines === 2 ? getResponsiveTabletHeight(24)
              : getResponsiveTabletHeight(4),
          }}
        >
          <Text style={{ fontFamily: "Poppins-Medium", fontSize: getResponsiveTabletHeight(13), color: "#F1F1F1" }}>{projObj.projectClient}</Text>
        </View>
        <View style={{ marginTop: getResponsiveTabletHeight(4) }}>
          <Text style={{ fontFamily: "Poppins-SemiBold", fontSize: getResponsiveTabletHeight(13), color: "#F1F1F1" }}>{projObj.projectNumber}</Text>
        </View>
      </View>
    </View>
  </TouchableOpacity>;
}

export default TabletProject;
