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

import Lightbox from '../popups/Lightbox';
import SvgButton from '../../../ecoUI/SvgButton';


const SingleGallery = ({useGalleryHelpers}) => {
  const { 
    date1, 
    date2, 
    curStation,
    curImages, 
    setLeaving, 
    setShowMainNav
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
    permissions,
    timeConverter,
  } = useUniversalState();

  const {
    dir,
    img1,
    img2,
    setDropdown1,
    setDropdown2,
    setDirectionDropdown,
    setPhotoStationDropdown,
    setShowLightbox, showLightbox,
    lightboxImage, setLightboxImage,


    dirMap,



    startEditing,
    getPixelsFromRow,
    returnCoords,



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
              <SvgButton onPress={() => setLeaving(true)} style={{ marginRight: getResponsiveWidth(18) }}>
                <EcoLeave />
              </SvgButton>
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
              hitSlop={{ top: getResponsiveHeight(10), bottom: getResponsiveHeight(10), right: getResponsiveHeight(10) }}
              style={{ flexDirection: 'row', alignItems: 'center' }}
              onPress={() => setPhotoStationDropdown(true)}
            >
              <View style={{ marginRight: getResponsiveWidth(8) }}>
                <EcoSnapDropDownPin />
              </View>
              <Text numberOfLines={1} style={{ ...styles.subheaderText, maxWidth: getResponsiveWidth(175) }}>
                {curStation.stationName}
              </Text>
              <View style={{ marginLeft: getResponsiveWidth(16) }}>
                <EcoSnapDropDownArrow />
              </View>
            </TouchableOpacity>
            {(
              permissions[`${projectID}_edit`]
            ) &&
              <TouchableOpacity hitSlop={getResponsiveHeight(10)} onPress={() => startEditing()}>
                <Text style={{ fontFamily: 'Poppins-SemiBold', color: '#93DDFF', fontSize: getResponsiveHeight(16) }}>Edit</Text>
              </TouchableOpacity>
            }
          </View>
        </View>
        <View style={{ marginTop: getResponsiveHeight(18), marginHorizontal: getResponsiveWidth(16), ...styles.line }}></View>
        <View
          style={{
            marginTop: getResponsiveHeight(36),
            height: getResponsiveHeight(468),
            paddingHorizontal: getResponsiveWidth(16),
          }}
        >
          <View>
              <TouchableOpacity
                hitSlop={{ top: getResponsiveHeight(10), bottom: getResponsiveHeight(10), right: getResponsiveHeight(10) }}
                style={{ flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', marginBottom: getResponsiveHeight(12) }}
                onPress={() => setDropdown1(true)}
              >
                {date1 ?
                  <Text style={{ ...styles.dateText }}>{timeConverter(date1).date} {timeConverter(date1).time}</Text>
                : <Text style={{ ...styles.emptyDateText }}>Empty Date</Text>}
                <View style={{ marginLeft: getResponsiveWidth(10) }}>
                  <EcoSnapDropDownArrow />
                </View>
              </TouchableOpacity>
              {img1 && date1 &&
                <View>
                  <Pressable
                    onPress={() => {
                      setShowLightbox(true);
                      setLightboxImage(img1);
                      setShowMainNav(false)
                    }}
                  >
                    <ImageLoader
                      style={{ height: getResponsiveHeight(159), width: getResponsiveWidth(358), borderRadius: 7 }}
                      img={img1.imageLink}
                    />
                    {img1.caption &&
                      <Text style={{ ...styles.captionText, marginTop: getResponsiveHeight(12) }}>
                        {img1.caption}
                      </Text>
                    }
                  </Pressable>
                </View>
              }
              {(!img1 || !date1) && <View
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
          </View>
        </View>
        <View
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            height: getResponsiveHeight(256),
            width: deviceWidth,
            borderTopColor: '#5A5A5A',
            borderTopWidth: 1,
            paddingHorizontal: getResponsiveWidth(16),
          }}
        >
          <Text
            style={{
              fontFamily: 'Poppins-Regular',
              fontSize: getResponsiveHeight(13),
              color: '#CCCCCC',
              marginTop: getResponsiveHeight(16),
            }}
          >
            File Name: <Text style={{fontFamily: "Poppins-Medium", color: "#F1F1F1"}}>{curStation.stationName}</Text>
          </Text>
          <Text
            style={{
              fontFamily: 'Poppins-Regular',
              fontSize: getResponsiveHeight(13),
              color: '#CCCCCC',
              marginTop: getResponsiveHeight(8),
            }}
          >
            Date: <Text style={{fontFamily: "Poppins-Medium", color: "#F1F1F1"}}>{timeConverter(date1).date}</Text>
          </Text>
          <Text
            style={{
              fontFamily: 'Poppins-Regular',
              fontSize: getResponsiveHeight(13),
              color: '#CCCCCC',
              marginTop: getResponsiveHeight(8),
            }}
          >
            DTimestamp: <Text style={{fontFamily: "Poppins-Medium", color: "#F1F1F1"}}>{timeConverter(date1).time}</Text>
          </Text>
          <Text
            style={{
              fontFamily: 'Poppins-Regular',
              fontSize: getResponsiveHeight(13),
              color: '#CCCCCC',
              marginTop: getResponsiveHeight(8),
            }}
          >
            Longitude: <Text style={{fontFamily: "Poppins-Medium", color: "#F1F1F1"}}>{returnCoords(img1).lat}</Text>
          </Text>
          <Text
            style={{
              fontFamily: 'Poppins-Regular',
              fontSize: getResponsiveHeight(13),
              color: '#CCCCCC',
              marginTop: getResponsiveHeight(8),
            }}
          >
            Latitude: <Text style={{fontFamily: "Poppins-Medium", color: "#F1F1F1"}}>{returnCoords(img1).lng}</Text>
          </Text>
        </View>
      </KeyboardAvoidingView>
    </>
  );
};


export default SingleGallery;
