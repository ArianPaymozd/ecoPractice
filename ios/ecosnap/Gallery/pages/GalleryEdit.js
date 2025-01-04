import { useGlobalState } from '../../Context';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  KeyboardAvoidingView,
  Pressable,
  Platform,
  Keyboard,
} from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';

import Animated from 'react-native-reanimated';
import { gridArea } from '../../../layoutHelpers';
import { useUniversalState } from '../../../Context';
import { LinearGradient } from 'expo-linear-gradient';

import EcoSnapEmptyPic from '../../assets/icons/EcoSnapEmptyPic.svg';
import EcoSnapBluePencil from '../../assets/icons/EcoSnapBluePencil.svg';
import EcoEmptyCloud from '../../assets/icons/EcoEmptyCloud.svg';
import EcoSnapDropDownArrow from '../../assets/icons/EcoSnapDropDownArrow.svg';

import ImageLoader from '../../../universalComponents/ImageLoader';
import Canceling from '../popups/Canceling';

const GalleryEdit = ({useGalleryHelpers}) => {
  const { 
    setShowMainNav, 
    date1, 
    setDate1, 
    date2, 
    setDate2, 
    curStation, 
  } = useGlobalState();

  const {
    stationData,
    stationID,
    deviceWidth,
    getResponsiveHeight,
    getResponsiveWidth,
  } = useUniversalState();

  const {
    dir, setDir,
    dateDropdown,
    dropdown1, setDropdown1,
    dropdown2, setDropdown2,
    directionDropdown, setDirectionDropdown,
    photoStationDropdown, setPhotoStationDropdown,
    newStationName,
    newImage1,
    newImage2,
    newCaption1, setNewCaption1,
    newCaption2, setNewCaption2,
    canceling, setCanceling,



    dirMap,



    translateX,
    stationInputRef,



    stopEditing,
    madeEdits,
    getPixelsFromRow,



    handleStationPickerChange,
    handleStationNameChange,
    handleImageSelect,
    handleSave,



    styles
  } = useGalleryHelpers


  return (
    <>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        enabled
        keyboardVerticalOffset={100}
        style={{ ...gridArea(844, 9, [0, 0, 844, 9]), backgroundColor: '#222222' }}
      >
        <View style={{ marginTop: getResponsiveHeight(68), height: getResponsiveHeight(42), paddingHorizontal: getResponsiveWidth(16) }}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Animated.View ref={stationInputRef} style={{ alignItems: 'center', flexDirection: 'row' }}>
              <TextInput
                placeholder={curStation.stationName}
                value={newStationName}
                onChangeText={handleStationNameChange}
                numberOfLines={1}
                style={{ ...styles.headerText, paddingRight: getResponsiveWidth(40), maxWidth: getResponsiveWidth(340) }}
              />
              <Animated.View
                style={{
                  width: getResponsiveWidth(43),
                  position: 'absolute',
                  height: '100%',
                  right: 0,
                  top: 0,
                  justifyContent: 'center',
                  alignItems: 'center',
                  zIndex: -1,
                  transform: [{ translateX }],
                }}
              >
                <EcoSnapBluePencil />
              </Animated.View>
            </Animated.View>
          </View>
        </View>
        <View style={{ marginTop: getResponsiveHeight(28), marginHorizontal: getResponsiveWidth(16), ...styles.line }}></View>
        {curStation.numDirections !== 1 && <View
          style={
            {  marginTop: getResponsiveHeight(24), marginHorizontal: getResponsiveWidth(16), zIndex: 9, width: 'fit-content' }
          }
        >
          <TouchableOpacity
            hitSlop={{ top: getResponsiveHeight(10), bottom: getResponsiveHeight(10), right: getResponsiveHeight(10) }}
            style={{ flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start' }}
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
            <View style={{ marginLeft: getResponsiveWidth(10) }}>
              <EcoSnapDropDownArrow />
            </View>
          </TouchableOpacity>
        </View>}
        <View
          style={
            { marginTop: getResponsiveHeight(36), paddingHorizontal: getResponsiveWidth(16), zIndex: 100 }
          }
        >
          <ScrollView style={{height: getResponsiveHeight(Keyboard.isVisible() ? 350 : 700)}}>
            <Pressable>
              <TouchableOpacity
                hitSlop={{ top: getResponsiveHeight(10), bottom: getResponsiveHeight(10), right: getResponsiveHeight(10) }}
                style={{ flexDirection: 'row', alignItems: 'center', marginBottom: getResponsiveHeight(12), alignSelf: 'flex-start' }}
                onPress={() => setDropdown1(true)}
              >
                {date1 &&
                  <Text style={{ ...styles.dateText }}>{date1}</Text>
                }
                {!date1 && 
                  <Text style={{ ...styles.emptyDateText }}>Select a Date</Text>
                }
                <View style={{ marginLeft: getResponsiveWidth(10) }}>
                  <EcoSnapDropDownArrow />
                </View>
              </TouchableOpacity>
              <TouchableOpacity disabled={!date1} onPress={() => handleImageSelect(1)}>
                {newImage1 && newImage1 !== undefined &&
                  <ImageLoader
                    style={{ height: getResponsiveHeight(159), width: getResponsiveWidth(358), borderRadius: 7 }}
                    img={newImage1.uri}
                  />
                }
                {(!newImage1 || newImage1 === undefined) && 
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
              </TouchableOpacity>
              {newImage1 && newImage1 !== undefined &&
                <TouchableOpacity hitSlop={{bottom: getResponsiveHeight(10), right: getResponsiveHeight(10)}} style={{ alignSelf: 'flex-start' }} onPress={() => handleImageSelect(1)}>
                  <Text style={{ justifyContent: 'flex-end', ...styles.replaceText, marginTop: getResponsiveHeight(12) }}>Replace</Text>
                </TouchableOpacity>
              }
              <View style={{ marginTop: getResponsiveHeight(28) }}>
                <Text style={{ ...styles.captionHeader, marginBottom: getResponsiveHeight(8) }}>CAPTION</Text>
                <TextInput
                  placeholder='Add caption (optional)'
                  multiline={true}
                  value={newCaption1}
                  editable={date1 !== null && date1.length ? true : false}
                  onChangeText={setNewCaption1}
                  style={{ ...styles.captionBox, ...styles.inputText }}
                  placeholderTextColor={styles.captionPlaceHolderText.color}
                  placeholderStyle={styles.captionPlaceHolderText.fontFamily}
                />
              </View>
              <View style={{ paddingVertical: getResponsiveHeight(32) }}>
                <View style={{ ...styles.line }}></View>
              </View>
              <TouchableOpacity
                hitSlop={{ top: getResponsiveHeight(10), bottom: getResponsiveHeight(10), right: getResponsiveHeight(10) }}
                style={{ flexDirection: 'row', alignItems: 'center', marginBottom: getResponsiveHeight(12), alignSelf: 'flex-start' }}
                onPress={() => setDropdown2(true)}
              >
                {date2 &&
                  <Text style={{ ...styles.dateText }}>{date2}</Text>
                }
                {!date2 && 
                  <Text style={{ ...styles.emptyDateText }}>Select a Date</Text>
                }
                <View style={{ marginLeft: getResponsiveWidth(10) }}>
                  <EcoSnapDropDownArrow />
                </View>
              </TouchableOpacity>
              <TouchableOpacity disabled={!date2} onPress={() => handleImageSelect(2)}>
                {date2 && date2.length && newImage2 && newImage2 !== undefined &&
                  <ImageLoader
                    style={{ height: getResponsiveHeight(159), width: getResponsiveWidth(358), borderRadius: 7 }}
                    img={newImage2.uri}
                  />
                }
                {(!date2 || !newImage2 || newImage2 === undefined) && 
                  <>
                    {!date2 && !date2.length > 0 &&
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
                  </>
                }
              </TouchableOpacity>
              {date2 && date2.length > 0 && newImage2 && newImage2 !== undefined &&
                <TouchableOpacity hitSlop={{ bottom: getResponsiveHeight(10), right: getResponsiveHeight(10) }} onPress={() => handleImageSelect(2)} style={{alignSelf: 'flex-start'}}>
                  <Text style={{ justifyContent: 'flex-end', ...styles.replaceText, marginTop: getResponsiveHeight(12) }}>Replace</Text>
                </TouchableOpacity>
              }
              
              {date2 && date2.length > 0 &&
                <View style={{ marginTop: getResponsiveHeight(28) }}>
                  <Text style={{ ...styles.captionHeader, marginBottom: getResponsiveHeight(8) }}>CAPTION</Text>
                  <TextInput
                    placeholder='Add caption (optional)'
                    multiline={true}
                    value={newCaption2}
                    editable={date2 !== null && date2.length > 0 ? true : false}
                    onChangeText={setNewCaption2}
                    style={{ ...styles.captionBox, ...styles.inputText }}
                    placeholderTextColor={styles.captionPlaceHolderText.color}
                    placeholderStyle={styles.captionPlaceHolderText.fontFamily}
                  />
                </View>
              }
              <View style={{ height: getResponsiveHeight(200) }}></View>
            </Pressable>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
      {canceling && (
        <Canceling useGalleryHelpers={useGalleryHelpers} />
      )}
      {!canceling &&
        <LinearGradient
          start={[0, 0]}
          end={[0, 1]}
          colors={['transparent', '#222222']}
          style={{ ...gridArea(844, 9, [736, 0, 844, 9]) }}
        >
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              paddingHorizontal: getResponsiveWidth(16),
              paddingTop: getResponsiveHeight(20),
              paddingBottom: getResponsiveHeight(40),
            }}
          >
            <TouchableOpacity
              style={{
                ...styles.grayButton,
                width: getResponsiveWidth(171),
                alignItems: 'center',
                justifyContent: 'center',
              }}
              onPress={() => (madeEdits() ? setCanceling(true) : stopEditing())}
            >
              <Text style={{ ...styles.buttonText }}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                ...styles.grayButton,
                backgroundColor: madeEdits() ? '#76b1cc' : '#3f3f3f',
                width: getResponsiveWidth(171),
                alignItems: 'center',
                justifyContent: 'center',
              }}
              disabled={!madeEdits()}
              onPress={() => {
                handleSave();
                setShowMainNav(true);
              }}
            >
              <Text style={{ ...styles.buttonText, color: madeEdits() ? '#f1f1f1' : '#818181' }}>Save</Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>
      }
    </>
  );
};


export default GalleryEdit;
