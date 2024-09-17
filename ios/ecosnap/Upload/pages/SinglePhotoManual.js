import {
  Image,
  Text,
  Pressable,
  TouchableOpacity,
  View,
} from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import React from 'react';
import { useGlobalState } from '../../Context';
import { useUniversalState } from '../../../Context';
import { gridArea } from '../../../layoutHelpers';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
FadeIn,
FadeOut,
SlideInDown,
SlideOutDown,
} from 'react-native-reanimated';

import EcoManualDateEdit from '../../assets/icons/EcoManualDateEdit.svg';
import EcoCirclePlus from '../../assets/icons/EcoCirclePlus.svg';
import CalendarPicker from 'react-native-calendar-picker';
import TwoButtonGradient from '../components/TwoButtonGradient';
import Picker from '../../../universalComponents/Picker';


const SinglePhotoManual = ({useUploadHelpers}) => {
  const {
  } = useGlobalState();

  const {
      deviceHeight,
      deviceWidth,
      getPixelsFromRow,
      getResponsiveHeight,
      getResponsiveWidth
  } = useUniversalState();

  const {
      selectedStation,
      uploadNumber,
      setClearing,
      showDatePicker, setShowDatePicker,
      manualDate, setManualDate,
      progress,
      files,
      manualStationObj,
      manualImageObj,
      singlePhotoDir, setSinglePhotoDir,
      showDirPicker, setShowDirPicker,


      dirs,
      uploadNumberInfo,
      parseManualPic,
      handleImgUpload,
      setDate,
      confirmManualDate,
      handleChangeSinglePhotoDir,


      styles
  } = useUploadHelpers;

  const returnDir = () => {
    const dir = Object.keys(progress).find(i => progress[i].image.length > 0)
    if (dir === undefined) return {value: "", label: ""}
    return dirs.find(i => i.value === dir)
  }

  return (
    <>
      <View style={showDatePicker ? { ...gridArea(844, 9, [0, 0, 844, 9]) } : { ...gridArea(844, 9, [170, 0, 844, 9]) }}>
          <View
          style={{
              ...(showDatePicker ? gridArea(844, 9, [212, 1, 844, 8]) : gridArea(844, 9, [42, 1, 844, 8])),
              height: deviceHeight * 0.74,
          }}
          >
          <View
            style={{
                width: "100%",
                flexDirection: 'row',
                alignItems: 'center',
            }}
          >
            <TouchableOpacity
                style={{ flexDirection: 'row', alignItems: 'center', marginBottom: getResponsiveHeight(20), alignSelf: 'flex-start' }}
                onPress={() => setShowDatePicker(true)}
            >
                {manualDate.length ?
                <Text style={{ color: '#ededed', fontFamily: 'Poppins-SemiBold', fontSize: getResponsiveHeight(16) }}>{manualDate}</Text>
                : <Text style={{ ...styles.emptyDateText }}>Select a Date</Text>}
                <View style={{ marginLeft: getResponsiveWidth(10) }}>
                <EcoManualDateEdit />
                </View>
            </TouchableOpacity>
            {selectedStation.oneOff !== true && <TouchableOpacity
                style={{ flexDirection: 'row', alignItems: 'center', marginBottom: getResponsiveHeight(20), alignSelf: 'flex-start', position: "absolute", right: 0 }}
                onPress={() => setShowDirPicker(true)}
            >
                <Text style={{ color: '#ededed', fontFamily: 'Poppins-SemiBold', fontSize: getResponsiveHeight(16) }}>{dirs.find(i => i.value === singlePhotoDir).label}</Text>
                <View style={{ marginLeft: getResponsiveWidth(10) }}>
                <EcoManualDateEdit />
                </View>
            </TouchableOpacity>}
          </View>
            <View style={{marginBottom: getResponsiveHeight(4)}}>
                {Object.keys(progress).some(i => progress[i].image.length > 0) &&
                    <View>
                        <Image
                        source={{ uri: progress[returnDir().value].image }}
                        style={{ width: getResponsiveWidth(358), height: getResponsiveHeight(159), borderRadius: 7 }}
                        />
                        <View
                        style={{
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            marginBottom: getResponsiveHeight(40),
                            marginTop: getResponsiveHeight(8),
                        }}
                        >
                        <Text style={{ ...styles.directionText }}>{returnDir().label}</Text>
                        <TouchableOpacity onPress={() => parseManualPic(returnDir().value)}>
                            <Text style={{ color: '#98c93c', fontFamily: 'Poppins-SemiBold', fontSize: getResponsiveHeight(14) }}>
                            Replace
                            </Text>
                        </TouchableOpacity>
                        </View>
                    </View>
                }
                {!Object.keys(progress).some(i => progress[i].image.length > 0) &&
                    <TouchableOpacity onPress={() => parseManualPic(returnDir().value)}>
                        <View style={{ ...styles.manualPhotoSelect, marginBottom: getResponsiveHeight(16) }}>
                        <Text style={{ color: '#F1F1F1', fontSize:getResponsiveHeight(14.5), fontFamily: 'Poppins-Regular' }}>{returnDir().label}</Text>
                        <View>
                            <EcoCirclePlus />
                        </View>
                        </View>
                    </TouchableOpacity>
                }
            </View>
          </View>
          {files.length > 0 && !showDatePicker &&
              <TwoButtonGradient
                  height={getResponsiveHeight(108)}
                  rightBackground={files.length === selectedStation.numDirections && manualDate.length ? '#98c93c' : '#5e5e5e'}
                  rightDisabled={files.length !== selectedStation.numDirections || !manualDate.length}
                  leftText='Clear All'
                  rightText='Upload'
                  rightColor={files.length === selectedStation.numDirections && manualDate.length ? '#f1f1f1' : '#ABABAB'}
                  leftHandler={() => setClearing(true)}
                  rightHandler={() => handleImgUpload(manualImageObj, manualStationObj, 'manual', false)}
              />
          }
          {showDatePicker &&
              <Animated.View
                  entering={FadeIn}
                  exiting={FadeOut}
                  style={{ ...gridArea(844, 9, [0, 0, 844, 9]), backgroundColor: 'rgba(0,0,0,0.83)' }}
              >
                  <Pressable
                  style={{ width: '100%', height: '100%' }}
                  onPress={() => {
                      setManualDate('');
                      setShowDatePicker(false);
                  }}
                  ></Pressable>

                  <Animated.View
                  entering={SlideInDown}
                  exiting={SlideOutDown}
                  style={{ ...gridArea(844, 9, [350, 0, 844, 9]), zIndex: 1000, ...styles.datePicker, height: deviceHeight }}
                  >
                  <CalendarPicker
                      onDateChange={setDate}
                      textStyle={{ color: '#ededed', fontFamily: 'Poppins-Medium', fontSize: getResponsiveHeight(15) }}
                      selectedDayStyle={{ backgroundColor: '#98c93c' }}
                      selectedDayTextStyle={{ color: '#ededed', fontFamily: 'Poppins-SemiBold', fontSize: getResponsiveHeight(15) }}
                      monthTitleStyle={{ color: '#f1f1f1', fontFamily: 'Poppins-SemiBold', fontSize: getResponsiveHeight(16) }}
                      yearTitleStyle={{ color: '#f1f1f1', fontFamily: 'Poppins-SemiBold', fontSize: getResponsiveHeight(16) }}
                      todayBackgroundColor='#1e1e1e'
                      todayTextStyle={{ color: '#ededed', fontFamily: 'Poppins-Medium', fontSize: getResponsiveHeight(15) }}
                  />
                  <View
                      style={{
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                      paddingHorizontal: getResponsiveWidth(16),
                      zIndex: 40,
                      marginTop: getResponsiveHeight(28),
                      }}
                  >
                      <TouchableOpacity
                      style={{
                          ...styles.grayButton,
                          width: getResponsiveWidth(171),
                          alignItems: 'center',
                          justifyContent: 'center',
                      }}
                      onPress={() => {
                          setManualDate('');
                          setShowDatePicker(false);
                      }}
                      >
                      <Text style={{ ...styles.buttonText }}>Cancel</Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                      style={{
                          ...styles.grayButton,
                          backgroundColor: '#98c93c',
                          width: getResponsiveWidth(171),
                          alignItems: 'center',
                          justifyContent: 'center',
                      }}
                      onPress={() => confirmManualDate()}
                      >
                      <Text style={{ ...styles.buttonText, color: '#f1f1f1' }}>Confirm</Text>
                      </TouchableOpacity>
                  </View>
                  </Animated.View>
              </Animated.View>
          }
      </View>
        {
        showDirPicker && 
        <Picker
            selected={singlePhotoDir}
            set={handleChangeSinglePhotoDir}
            items={dirs}
            toggler={setShowDirPicker}
            name='Choose a Direction'
        />
        }
    </>
  )
}

export default SinglePhotoManual;