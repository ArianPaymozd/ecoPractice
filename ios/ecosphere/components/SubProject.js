import { useState } from 'react';
import { useGlobalState } from '../Context';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useUniversalState } from '../../Context';

import EcoMore from '../assets/icons/EcoMore.svg';
import SvgButton from '../../ecoUI/SvgButton';
import { useDispatch } from 'react-redux';
import { replaceAppState } from '../../slices/globalValuesSlice';
import { replaceStationID } from '../../slices/globalDataSlice';

const SubProject = (props) => {
  const { subProjectName = '', date, app, subProjectID, showMore = false, creator = '' } = props;
  const { setIsModalVisible, setModalProjectID, setShowMainNav, listView } = useGlobalState();
  const { 
    projectID, 
    projects, 
    userEmail, 
    getResponsiveHeight, 
    getResponsiveWidth, 
    permissions, 
    isTablet, 
    getResponsiveTabletHeight,
    getResponsiveTabletWidth,
    timeConverter,
  } = useUniversalState();
  const [lines, setLines] = useState(1);

  const dispatch = useDispatch();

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
        dispatch(replaceStationID(subProjectID));
        dispatch(replaceAppState(1));
        break;
      case 'ecodocs':
        break;
    }
  };
S
  return listView && !isTablet ?
      <TouchableOpacity onPress={() => handleRedirect()}>
        <View style={{ 
          ...styles.project, 
          width: getResponsiveWidth(358),
          justifyContent: 'center',
          padding: getResponsiveHeight(16),
        }}>
          <View>
            <View
              style={{ 
                flexDirection: 'row', 
                alignItems: 'center', 
                justifyContent: 'space-between', 
              }}
            >
              <Text
                numberOfLines={2}
                style={{ ...styles.projectNameText, fontSize: getResponsiveHeight(14), width: getResponsiveWidth(300) }}
                onTextLayout={({ nativeEvent: { lines } }) => {
                  setLines(lines.length);
                }}
              >
                {subProjectName}
              </Text>
              {showMore &&
                permissions[`${projectID}_edit`] && (
                  <SvgButton
                    onPress={handleButtonClick}
                    style={{ 
                      ...styles.projectMoreBtn, 
                      justifyContent: 'center' 
                  }}
                  >
                    <EcoMore />
                  </SvgButton>
                )}
            </View>
            <View style={{ marginTop: lines > 0 ? getResponsiveHeight(24) / lines : getResponsiveHeight(48) }}>
              <Text 
              numberOfLines={1} 
              style={{ 
                ...styles.projectClientText, 
                fontSize: getResponsiveHeight(12), 
                width: getResponsiveWidth(326)}}>{creator.length ? creator : 'Name'}</Text>
            </View>
            <View style={{ marginTop: getResponsiveHeight(4) }}>
              <Text
                style={{ ...styles.projectNumberText, fontSize: getResponsiveHeight(12), fontFamily: date.length ? 'Poppins-SemiBold' : 'Poppins-Italic' }}
              >
                {/* {date ? date : 'No Photos Added'} */}
                {date ? `${timeConverter(date).date} ${timeConverter(date).time}` : 'No Photos Added'}
              </Text>
            </View>
          </View>
        </View>
      </TouchableOpacity>

    : isTablet ?
  
      <TouchableOpacity onPress={() => handleRedirect()}>
        <View style={{ 
          backgroundColor: 'rgba(90, 90, 90, 0.48)',
          borderRadius: 7,
          paddingVertical: getResponsiveTabletWidth(16),
          paddingHorizontal: getResponsiveTabletWidth(20),
          width: getResponsiveTabletWidth(348),
          height: getResponsiveTabletHeight(136),
        }}>
          <View>
            <View
              style={{ 
                flexDirection: 'row', 
                alignItems: 'center', 
                justifyContent: 'space-between', 
             }}
            >
              <Text
                numberOfLines={2}
                style={{ 
                  ...styles.projectNameText, 
                  fontSize: getResponsiveTabletHeight(15), 
                  width: getResponsiveTabletWidth(291) 
                }}
                onTextLayout={({ nativeEvent: { lines } }) => {
                  setLines(lines.length);
                }}
              >
                {subProjectName}
              </Text>
              {showMore &&
                permissions[`${projectID}_edit`] && (
                  <SvgButton
                    onPress={handleButtonClick}
                    hitSlop={{ top: 10, bottom: 10 }}
                    style={{ 
                      ...styles.projectMoreBtn, 
                      width: getResponsiveTabletWidth(30),
                      height: getResponsiveTabletHeight(25), 
                      justifyContent: 'center', 
                      alignItems: 'center',
                      }}
                     >
                    <EcoMore 
                      height={getResponsiveTabletHeight(20)}
                      width={getResponsiveTabletWidth(20)}
                    />
                  </SvgButton>
                )}
            </View>
            <View
              style={{
                marginTop:
                  lines === 1 ? getResponsiveTabletHeight(36)
                  : getResponsiveTabletHeight(28)
              }}
            >
              <Text 
                numberOfLines={1}
                style={{ 
                  ...styles.projectClientText, 
                  fontSize: getResponsiveTabletHeight(13), 
                }}>
                  {creator}
              </Text>
            </View>

            <View style={{ marginTop: getResponsiveTabletHeight(4) }}>
              <Text
                style={{ ...styles.projectNumberText, fontSize: getResponsiveTabletHeight(14), fontFamily: date.length ? 'Poppins-SemiBold' : 'Poppins-Italic' }}
              >
                {date.length ? date : 'No Photos Added'}
              </Text>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    :
      <TouchableOpacity onPress={() => handleRedirect()}>
        <View style={{ ...styles.project, paddingLeft: getResponsiveWidth(16) }}>
          <View>
            <View
              style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: getResponsiveHeight(16) }}
            >
              <Text
                numberOfLines={3}
                style={{ ...styles.projectNameText, fontSize: getResponsiveHeight(14), width: getResponsiveWidth(103) }}
                onTextLayout={({ nativeEvent: { lines } }) => {
                  setLines(lines.length);
                }}
              >
                {subProjectName}
              </Text>
              {showMore &&
                permissions[`${projectID}_edit`] && (
                  <SvgButton
                    onPress={handleButtonClick}
                    hitSlop={{ top: 10, bottom: 10 }}
                    style={{ ...styles.projectMoreBtn, width: getResponsiveWidth(30), height: getResponsiveHeight(25), justifyContent: 'center', alignItems: 'center'}}
                  >
                    <EcoMore />
                  </SvgButton>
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
              <Text 
                numberOfLines={1}
                style={{ ...styles.projectClientText, fontSize: getResponsiveHeight(11), }}>
                  {creator}
              </Text>
            </View>
            <View style={{ marginTop: getResponsiveHeight(4) }}>
              <Text
                style={{ ...styles.projectNumberText, fontSize: getResponsiveHeight(12), fontFamily: date.length ? 'Poppins-SemiBold' : 'Poppins-Italic' }}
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
    color: '#f1f1f1',
    width: '79%',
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
    zIndex: 30,
    justifyContent: 'flex-end',
    flexDirection: 'row',
  },
});

export default SubProject;
