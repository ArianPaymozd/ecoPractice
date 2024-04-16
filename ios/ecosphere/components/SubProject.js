import { useState } from 'react';
import { useGlobalState } from '../Context';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useUniversalState } from '../../Context';

import EcoMore from '../assets/icons/EcoMore.svg';

const SubProject = (props) => {
  const { subProjectName = '', date, app, subProjectID, showMore = false, creator = '' } = props;
  const { setIsModalVisible, setModalProjectID, setShowMainNav, listView } = useGlobalState();
  const { projectID, setAppState, setStationID, projects, userEmail } = useUniversalState();
  const [lines, setLines] = useState(1);
  const handleButtonClick = () => {
    setIsModalVisible(true);
    setModalProjectID(subProjectID);
    setShowMainNav(false);
  };

  const handleRedirect = async () => {
    switch (app) {
      case 'ecoscan':
        break;
      case 'ecosnap':
        setStationID(subProjectID);
        setAppState(1);
        break;
      case 'ecodocs':
        break;
    }
  };

  return listView ?
      <TouchableOpacity onPress={() => handleRedirect()}>
        <View style={{ ...styles.project, paddingLeft: 16 }}>
          <View>
            <View
              style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 16 }}
            >
              <Text
                numberOfLines={2}
                style={{ ...styles.projectNameText, width: '85%' }}
                onTextLayout={({ nativeEvent: { lines } }) => {
                  setLines(lines.length);
                }}
              >
                {subProjectName}
              </Text>
              {showMore &&
                projects.find((i) => i.projectID === projectID).users.find((user) => user.email === userEmail).edit && (
                  <TouchableOpacity
                    onPress={handleButtonClick}
                    style={{ ...styles.projectMoreBtn, justifyContent: 'center' }}
                  >
                    <EcoMore />
                  </TouchableOpacity>
                )}
            </View>
            <View style={{ marginTop: lines === 2 ? 12 : 24 }}>
              <Text style={{ ...styles.projectClientText }}>{creator.length ? creator : 'Name'}</Text>
            </View>
            <View style={{ marginTop: 4 }}>
              <Text
                style={{ ...styles.projectNumberText, fontFamily: date.length ? 'Poppins-SemiBold' : 'Poppins-Italic' }}
              >
                {date.length ? date : 'No Photos Added'}
              </Text>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    : <TouchableOpacity onPress={() => handleRedirect()}>
        <View style={{ ...styles.project, paddingLeft: 16 }}>
          <View>
            <View
              style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 16 }}
            >
              <Text
                numberOfLines={3}
                style={{ ...styles.projectNameText, width: '75%' }}
                onTextLayout={({ nativeEvent: { lines } }) => {
                  setLines(lines.length);
                }}
              >
                {subProjectName}
              </Text>
              {projects.find((i) => i.projectID === projectID).users.find((user) => user.email === userEmail).edit && (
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
                  lines === 1 ? 56
                  : lines === 2 ? 44
                  : 24,
              }}
            >
              <Text style={{ ...styles.projectClientText }}>Name</Text>
            </View>
            <View style={{ marginTop: 4 }}>
              <Text
                style={{ ...styles.projectNumberText, fontFamily: date.length ? 'Poppins-SemiBold' : 'Poppins-Italic' }}
              >
                {date.length ? date : 'No Photos Added'}
              </Text>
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
    zIndex: 30,
    width: 30,
    height: 25,
    justifyContent: 'flex-end',
    flexDirection: 'row',
  },
});

export default SubProject;
