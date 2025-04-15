import { useState } from 'react';
import { useGlobalState } from '../Context';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useUniversalState } from '../../Context';

import EcoMore from '../assets/icons/EcoMore.svg';
import { get } from 'react-native/Libraries/TurboModule/TurboModuleRegistry';
import { useDispatch } from 'react-redux';
import { startBuffering, stopBuffering } from '../../slices/globalValuesSlice';
import { replaceProjectClient, replaceProjectID } from '../../slices/globalDataSlice';

const Project = ({ projectName, projectID, projObj, showMore = false }) => {
  const { getProjectStations, setIsModalVisible, setModalProjectID, setShowMainNav, listView, getProjectDocs } = useGlobalState();
  const { updateStations, getResponsiveHeight, getResponsiveWidth, fillLocalAssetData } = useUniversalState();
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
    await fillLocalAssetData(projectID);
    await updateStations(projectID);
    await getProjectStations(projectID);
    await getProjectDocs(projectID)
    dispatch(stopBuffering());
  };
  
  return listView ?
      <TouchableOpacity onPress={() => handleSelectedProject(projectID)}>
        <View 
          style={{ 
            ...styles.project, 
            paddingHorizontal: getResponsiveWidth(16), 
            width: '98%'
          }}
        >
          <View>
            <View
              style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: getResponsiveHeight(16) }}
            >
              <Text
                numberOfLines={2}
                style={{ ...styles.projectNameText, fontSize: getResponsiveHeight(14), width: getResponsiveWidth(306) }}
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
                  style={{ ...styles.projectMoreBtn, width: getResponsiveWidth(30), height: getResponsiveHeight(25), justifyContent: 'center', alignItems: 'center' }}
                >
                  <EcoMore />
                </TouchableOpacity>
              )}
            </View>
            <View style={{ marginTop: lines > 0 ? getResponsiveHeight(24) / lines : getResponsiveHeight(24) }}>
              <Text style={{ ...styles.projectClientText, fontSize: getResponsiveHeight(11), }}>{projObj.projectClient}</Text>
            </View>
            <View style={{ marginTop: getResponsiveHeight(4) }}>
              <Text style={{ ...styles.projectNumberText, fontSize: getResponsiveHeight(12), }}>{projObj.projectNumber}</Text>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    : <TouchableOpacity onPress={() => handleSelectedProject(projectID)}>
        <View style={{ ...styles.project, paddingLeft: getResponsiveWidth(16) }}>
          <View>
            <View
              style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: getResponsiveHeight(16) }}
            >
              <Text
                numberOfLines={3}
                style={{ ...styles.projectNameText, fontSize: getResponsiveHeight(14), width: getResponsiveWidth(121) }}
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
                  style={{ ...styles.projectMoreBtn, width: getResponsiveWidth(30), height: getResponsiveHeight(25), justifyContent: 'center', alignItems: 'center' }}
                >
                  <EcoMore />
                </TouchableOpacity>
              )}
            </View>
            <View
              style={{
                marginTop:
                  lines === 1 ? getResponsiveHeight(56)
                  : lines === 2 ? getResponsiveHeight(44)
                  : getResponsiveHeight(24),
              }}
            >
              <Text style={{ ...styles.projectClientText, fontSize: getResponsiveHeight(11), }}>{projObj.projectClient}</Text>
            </View>
            <View style={{ marginTop: getResponsiveHeight(4) }}>
              <Text style={{ ...styles.projectNumberText, fontSize: getResponsiveHeight(12), }}>{projObj.projectNumber}</Text>
            </View>
          </View>
        </View>
      </TouchableOpacity>;
};

const styles = StyleSheet.create({
  project: {
    height: '100%',
    backgroundColor: 'rgba(90, 90, 90, 0.48)',
    borderRadius: 5,
  },
  assetButtonContainer: {
    display: 'flex',
    flexDirection: 'row',
    width: '100%',
  },
  page: {
    overflow: 'auto',
    height: '100%',
  },
  projectNameText: {
    fontFamily: 'Poppins-SemiBold',
    color: '#f1f1f1',
  },
  projectClientText: {
    fontFamily: 'Poppins-Medium',
    color: '#cccccc',
  },
  projectNumberText: {
    fontFamily: 'Poppins-SemiBold',
    color: '#f1f1f1',
  },
  projectMoreBtn: {
    justifyContent: 'flex-end',
    flexDirection: 'row',
  },
});

export default Project;
