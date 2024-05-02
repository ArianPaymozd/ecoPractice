import { useGlobalState } from '../../Context';
import {
  View,
  Text,
  TouchableOpacity,
  KeyboardAvoidingView,
  Pressable,
} from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';

import { gridArea } from '../../../layoutHelpers';
import { useUniversalState } from '../../../Context';

import EcoLeave from '../../assets/icons/EcoLeave.svg';
import EcoSnapDropDownPin from '../../assets/icons/EcoSnapDropDownPin.svg';
import EcoSnapEmptyPic from '../../assets/icons/EcoSnapEmptyPic.svg';
import EcoSnapDropDownArrow from '../../assets/icons/EcoSnapDropDownArrow.svg';

import ImageLoader from '../../../universalComponents/ImageLoader';

const GalleryStatic = ({useGalleryHelpers}) => {
  const { 
    date1, 
    date2, 
    curStation, 
    setLeaving, 
  } = useGlobalState();

  const {
    stationData,
    stationID,
    projectID,
    deviceWidth,
    projects,
    userEmail,
    getResponsiveHeight,
    getResponsiveWidth,
  } = useUniversalState();

  const {
    dir,
    setDropdown1,
    setDropdown2,
    setDirectionDropdown,
    setPhotoStationDropdown,



    dirMap,



    startEditing,
    getPixelsFromRow,



    styles
  } = useGalleryHelpers


  return (
    <>
      <KeyboardAvoidingView
        behavior={'height'}
        style={{ ...gridArea(844, 9, [0, 0, 844, 9]), backgroundColor: '#222222' }}
      >
        <View style={{ marginTop: getResponsiveHeight(68), paddingHorizontal: getResponsiveWidth(16), height: getResponsiveHeight(42) }}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <>
              <TouchableOpacity onPress={() => setLeaving(true)} style={{ width: getResponsiveWidth(39) }}>
                <EcoLeave />
              </TouchableOpacity>
              <Text style={styles.headerText}>Gallery</Text>
            </>
          </View>
        </View>
        <View
          style={{
            marginTop: getResponsiveHeight(8),
            height: getResponsiveHeight(24),
            paddingHorizontal: getResponsiveWidth(16),
            flexDirection: 'row',
            justifyContent: 'flex-end',
            zIndex: 99,
          }}
        >
          <View
            style={{
              width: '100%',
              justifyContent: 'space-between',
              flexDirection: 'row',
              alignItems: 'center',
              paddingLeft: getResponsiveWidth(39),
            }}
          >
            <TouchableOpacity
              style={{ flexDirection: 'row', alignItems: 'center' }}
              onPress={() => setPhotoStationDropdown(true)}
            >
              <View style={{ marginRight: getResponsiveWidth(8) }}>
                <EcoSnapDropDownPin />
              </View>
              <Text numberOfLines={1} style={{ ...styles.subheaderText, maxWidth: getResponsiveWidth(175) }}>
                {stationData.filter((station) => station.stationID === stationID)[0].stationName}
              </Text>
              <View style={{ marginLeft: getResponsiveWidth(16) }}>
                <EcoSnapDropDownArrow />
              </View>
            </TouchableOpacity>
            {(
              projects
                .find((project) => project.projectID === projectID)
                .users.find((user) => user.email === userEmail).edit
            ) &&
              <TouchableOpacity onPress={() => startEditing()}>
                <Text style={{ fontFamily: 'Poppins-SemiBold', color: '#93DDFF', fontSize: getResponsiveHeight(16) }}>Edit</Text>
              </TouchableOpacity>
            }
          </View>
        </View>
        <View style={{ marginTop: getResponsiveHeight(18), marginHorizontal: getResponsiveWidth(16), ...styles.line }}></View>
        <View
          style={
            { marginTop: getResponsiveHeight(24), paddingHorizontal: getResponsiveWidth(16) }
          }
        >
          <TouchableOpacity
            style={{ flexDirection: 'row', alignItems: 'center', }}
            onPress={() => setDirectionDropdown(true)}
          >
            <Text 
              style={{ 
                fontFamily: 'Poppins-SemiBold',
                fontSize: getResponsiveHeight(19),
                color: '#f1f1f1',
                height: getResponsiveHeight(25),
              }}
            >
              {dirMap.filter((i) => i.value === dir)[0].label}
            </Text>
            <View style={{ marginLeft: getResponsiveWidth(10), marginTop: getResponsiveHeight(4) }}>
              <EcoSnapDropDownArrow />
            </View>
          </TouchableOpacity>
        </View>
        <View
          style={{
            marginTop: getResponsiveHeight(36),
            height: getResponsiveHeight(468),
            paddingHorizontal: getResponsiveWidth(16),
          }}
        >
          <ScrollView>
            <Pressable>
              <TouchableOpacity
                style={{ flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', marginBottom: getResponsiveHeight(12) }}
                onPress={() => setDropdown1(true)}
              >
                {date1 ?
                  <Text style={{ ...styles.dateText }}>{date1}</Text>
                : <Text style={{ ...styles.emptyDateText }}>Empty Date</Text>}
                <View style={{ marginLeft: getResponsiveWidth(10) }}>
                  <EcoSnapDropDownArrow />
                </View>
              </TouchableOpacity>
              {curStation !== undefined && Object.keys(curStation.stationData).length > 0 && date1 &&
                <View>
                  <ImageLoader
                    style={{ height: getResponsiveHeight(159), width: getResponsiveWidth(358), borderRadius: 7 }}
                    img={curStation.stationData[date1][dir].fileData}
                  />
                  {curStation.stationData[date1][dir].caption ?
                    <Text style={{ ...styles.captionText, marginTop: getResponsiveHeight(12) }}>
                      {curStation.stationData[date1][dir].caption}
                    </Text>
                  : null}
                </View>
              }
              {(curStation === undefined || Object.keys(curStation.stationData).length === 0 || !date1) && <View
                  style={{
                    ...styles.emptyPic,
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: getResponsiveWidth(358),
                  }}
                >
                  <EcoSnapEmptyPic />
                </View>
              }
              <View style={{ ...styles.line, marginVertical: getResponsiveHeight(24) }}></View>
              <View style={{ marginBottom: getResponsiveHeight(12) }}>
                <TouchableOpacity
                  style={{ flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start' }}
                  onPress={() => setDropdown2(true)}
                >
                  {date2 ?
                    <Text style={{ ...styles.dateText }}>{date2}</Text>
                  : <Text style={{ ...styles.emptyDateText }}>Empty Date</Text>}
                  <View style={{ marginLeft: getResponsiveWidth(10) }}>
                    <EcoSnapDropDownArrow />
                  </View>
                </TouchableOpacity>
              </View>
              {curStation !== undefined && Object.keys(curStation.stationData).length > 0 && date2 &&
                <View>
                  <ImageLoader
                    style={{ height: getResponsiveHeight(159), width: getResponsiveWidth(358), borderRadius: 7 }}
                    img={curStation.stationData[date2][dir].fileData}
                  />
                  {curStation.stationData[date2][dir].caption ?
                    <Text style={{ ...styles.captionText, marginTop: getResponsiveHeight(12) }}>
                      {curStation.stationData[date2][dir].caption}
                    </Text>
                  : null}
                </View>
              }
              {(curStation === undefined || Object.keys(curStation.stationData).length === 0 || !date2) && 
                <View
                  style={{
                    ...styles.emptyPic,
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: getResponsiveWidth(358),
                  }}
                >
                  <EcoSnapEmptyPic />
                </View>
              }
              <View style={{ height: getResponsiveHeight(120) }}></View>
            </Pressable>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </>
  );
};


export default GalleryStatic;
