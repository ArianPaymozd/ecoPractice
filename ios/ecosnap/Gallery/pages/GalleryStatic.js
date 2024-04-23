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
        <View style={{ ...gridArea(844, 9, [68, 1, 110, 8]) }}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <>
              <TouchableOpacity onPress={() => setLeaving(true)} style={{ width: 39 }}>
                <EcoLeave />
              </TouchableOpacity>
              <Text style={styles.headerText}>Gallery</Text>
            </>
          </View>
        </View>
        <View
          style={{
            ...gridArea(844, 9, [118, 1, 142, 8]),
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
              paddingLeft: 39,
            }}
          >
            <TouchableOpacity
              style={{ flexDirection: 'row', alignItems: 'center' }}
              onPress={() => setPhotoStationDropdown(true)}
            >
              <View style={{ marginRight: 8 }}>
                <EcoSnapDropDownPin />
              </View>
              <Text numberOfLines={1} style={{ ...styles.subheaderText, maxWidth: 175 }}>
                {stationData.filter((station) => station.stationID === stationID)[0].stationName}
              </Text>
              <View style={{ marginLeft: 16 }}>
                <EcoSnapDropDownArrow />
              </View>
            </TouchableOpacity>
            {(
              projects
                .find((project) => project.projectID === projectID)
                .users.find((user) => user.email === userEmail).edit
            ) &&
              <TouchableOpacity onPress={() => startEditing()}>
                <Text style={{ fontFamily: 'Poppins-SemiBold', color: '#93DDFF', fontSize: 16 }}>Edit</Text>
              </TouchableOpacity>
            }
          </View>
        </View>
        <View style={{ ...gridArea(844, 9, [158, 1, 159, 8]), ...styles.line }}></View>
        <View
          style={
            { ...gridArea(844, 9, [183, 1, 212, 8]), zIndex: 9, width: 'fit-content' }
          }
        >
          <TouchableOpacity
            style={{ flexDirection: 'row', alignItems: 'center' }}
            onPress={() => setDirectionDropdown(true)}
          >
            <Text style={{ ...styles.directionText }}>{dirMap.filter((i) => i.value === dir)[0].label}</Text>
            <View style={{ marginLeft: 10 }}>
              <EcoSnapDropDownArrow />
            </View>
          </TouchableOpacity>
        </View>
        <View
          style={
            { ...gridArea(844, 9, [248, 1, 844, 8]) }
          }
        >
          <ScrollView>
            <Pressable>
              <TouchableOpacity
                style={{ flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', marginBottom: 12 }}
                onPress={() => setDropdown1(true)}
              >
                {date1 ?
                  <Text style={{ ...styles.dateText }}>{date1}</Text>
                : <Text style={{ ...styles.emptyDateText }}>Empty Date</Text>}
                <View style={{ marginLeft: 10 }}>
                  <EcoSnapDropDownArrow />
                </View>
              </TouchableOpacity>
              {curStation !== undefined && Object.keys(curStation.stationData).length > 0 && date1 &&
                <View>
                  <ImageLoader
                    style={{ height: 159, width: deviceWidth - 32, borderRadius: 7 }}
                    img={curStation.stationData[date1][dir].fileData}
                  />
                  {curStation.stationData[date1][dir].caption ?
                    <Text style={{ ...styles.captionText, marginTop: 12 }}>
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
                    width: deviceWidth - 32,
                  }}
                >
                  <EcoSnapEmptyPic />
                </View>
              }
              <View style={{ ...styles.line, marginTop: 24, marginBottom: 24 }}></View>
              <View style={{ marginBottom: 12 }}>
                <TouchableOpacity
                  style={{ flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start' }}
                  onPress={() => setDropdown2(true)}
                >
                  {date2 ?
                    <Text style={{ ...styles.dateText }}>{date2}</Text>
                  : <Text style={{ ...styles.emptyDateText }}>Empty Date</Text>}
                  <View style={{ marginLeft: 10 }}>
                    <EcoSnapDropDownArrow />
                  </View>
                </TouchableOpacity>
              </View>
              {curStation !== undefined && Object.keys(curStation.stationData).length > 0 && date2 &&
                <View>
                  <ImageLoader
                    style={{ height: 159, width: deviceWidth - 32, borderRadius: 7 }}
                    img={curStation.stationData[date2][dir].fileData}
                  />
                  {curStation.stationData[date2][dir].caption ?
                    <Text style={{ ...styles.captionText, marginTop: 12 }}>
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
                    width: deviceWidth - 32,
                  }}
                >
                  <EcoSnapEmptyPic />
                </View>
              }
              <View style={{ height: getPixelsFromRow(120) }}></View>
            </Pressable>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </>
  );
};


export default GalleryStatic;
