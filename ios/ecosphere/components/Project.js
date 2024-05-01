import { useState } from 'react';
import { useGlobalState } from '../Context';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useUniversalState } from '../../Context';

import EcoMore from '../assets/icons/EcoMore.svg';
import { get } from 'react-native/Libraries/TurboModule/TurboModuleRegistry';

const Project = ({ projectName, projectID, projObj, showMore = false }) => {
  const { getProjectStations, setIsModalVisible, setModalProjectID, setShowMainNav, listView } = useGlobalState();
  const { setProjectID, setBuffering, setProjectClient, updateStations, getResponsiveHeight, getResponsiveWidth } = useUniversalState();
  const [lines, setLines] = useState(1);
  
  const handleButtonClick = () => {
    setIsModalVisible(true);
    setModalProjectID(projectID);
    setShowMainNav(false);
  };

  const handleSelectedProject = async (projectID) => {
    setBuffering(true);
    setProjectID(projectID);
    setProjectClient(projObj.projectClient);
    await updateStations(projectID);
    await getProjectStations(projectID);
    setBuffering(false);
  };
  
  return listView ?
      <TouchableOpacity onPress={() => handleSelectedProject(projectID)}>
        <View style={{ ...styles.project, paddingLeft: getResponsiveWidth(16) }}>
          <View>
            <View
              style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: getResponsiveHeight(16) }}
            >
              <Text
                numberOfLines={2}
                style={{ ...styles.projectNameText, width: getResponsiveWidth(300) }}
                onTextLayout={({ nativeEvent: { lines } }) => {
                  setLines(lines.length);
                }}
              >
                {projectName}
              </Text>
              {showMore && (
                <TouchableOpacity
                  onPress={handleButtonClick}
                  style={{ ...styles.projectMoreBtn, justifyContent: 'center', alignItems: 'center' }}
                >
                  <EcoMore />
                </TouchableOpacity>
              )}
            </View>
            <View style={{ marginTop: lines === 2 ? getResponsiveHeight(12) : getResponsiveHeight(24) }}>
              <Text style={{ ...styles.projectClientText }}>{projObj.projectClient}</Text>
            </View>
            <View style={{ marginTop: getResponsiveHeight(4) }}>
              <Text style={{ ...styles.projectNumberText }}>{projObj.projectNumber}</Text>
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
                style={{ ...styles.projectNameText, width: getResponsiveWidth(121) }}
                onTextLayout={({ nativeEvent: { lines } }) => {
                  setLines(lines.length);
                }}
              >
                {projectName}
              </Text>
              {showMore && (
                <TouchableOpacity
                  onPress={handleButtonClick}
                  style={{ ...styles.projectMoreBtn, justifyContent: 'center' }}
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
              <Text style={{ ...styles.projectClientText }}>{projObj.projectClient}</Text>
            </View>
            <View style={{ marginTop: getResponsiveHeight(4) }}>
              <Text style={{ ...styles.projectNumberText }}>{projObj.projectNumber}</Text>
            </View>
          </View>
        </View>
      </TouchableOpacity>;
};

const styles = StyleSheet.create({
  project: {
    height: '100%',
    backgroundColor: 'rgba(90, 90, 90, 0.48)',
    borderRadius: 7,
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
    fontSize: 14,
    color: '#f1f1f1',
    width: '79%',
  },
  projectClientText: {
    fontFamily: 'Poppins-Medium',
    fontSize: 11,
    color: '#cccccc',
  },
  projectNumberText: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 12,
    color: '#f1f1f1',
  },
  projectMoreBtn: {
    width: 30,
    height: 25,
    justifyContent: 'flex-end',
    flexDirection: 'row',
  },
});

export default Project;
