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


const GalleryStatic = ({useGalleryHelpers}) => {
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
    showMore, setShowMore,
    uniqueDates, setUniqueDates,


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
              <SvgButton onPress={() => setLeaving(true)} style={{ marginRight: getResponsiveWidth(19) }}>
                <EcoLeave />
              </SvgButton>
              <Text style={styles.headerText}>Gallery</Text>
            </>
          </View>
        </View>
        <View
          style={{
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
              hitSlop={{ top: 10, bottom: 10 }}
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
        {curStation.numDirections !== 1 && <View
          style={
            { marginTop: getResponsiveHeight(24), paddingHorizontal: getResponsiveWidth(16) }
          }
        >
          <TouchableOpacity
            hitSlop={{ top: 10, bottom: 10 }}
            style={{ flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', }}
            onPress={() => curStation.numDirections !== 1 && setDirectionDropdown(true)}
          >
            <Text 
              style={{ 
                fontFamily: 'Poppins-SemiBold',
                fontSize: getResponsiveHeight(19),
                color: '#f1f1f1',
                height: getResponsiveHeight(25),
              }}
            >
              {dirMap.find((i) => i.value === dir).label}
            </Text>
            {curStation.numDirections !== 1 && <View style={{ marginLeft: getResponsiveWidth(10), marginTop: getResponsiveHeight(4) }}>
              <EcoSnapDropDownArrow />
            </View>}
          </TouchableOpacity>
        </View>}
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
                hitSlop={{ top: getResponsiveHeight(10), bottom: getResponsiveHeight(10) }}
                style={{ flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', marginBottom: getResponsiveHeight(12) }}
                onPress={() => setDropdown1(true)}
              >
                {date1 ?
                  <Text style={{ ...styles.dateText }}>
                    {timeConverter(date1).date} {timeConverter(date1).time} 
                  </Text>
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
                  </Pressable>
                  <Text style={{ ...styles.captionText, marginTop: getResponsiveHeight(12), position: !img1.caption && showMore === 1 ? "absolute" : "relative", opacity: !img1.caption && showMore === 1 ? 0 : 1 }}>
                    {img1.caption?.length > 0 && img1.caption}{showMore !== 1 && <Text onPress={() => {setShowMore(1)}} style={{color: "#A9A9A9", fontFamily: "Poppins-Medium", fontSize: getResponsiveHeight(12)}}>{" "}...more</Text>}
                  </Text>
                  {showMore === 1 && <View
                    style={{
                      marginTop: getResponsiveHeight(24),
                      width: deviceWidth,
                    }}
                  >
                    <Text
                      style={{
                        fontFamily: 'Poppins-Regular',
                        fontSize: getResponsiveHeight(13),
                        color: '#CCCCCC',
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
                      Timestamp: <Text style={{fontFamily: "Poppins-Medium", color: "#F1F1F1"}}>{timeConverter(date1).time}</Text>
                    </Text>
                    <Text
                      style={{
                        fontFamily: 'Poppins-Regular',
                        fontSize: getResponsiveHeight(13),
                        color: '#CCCCCC',
                        marginTop: getResponsiveHeight(8),
                      }}
                    >
                      Longitude: <Text style={{fontFamily: "Poppins-Medium", color: "#F1F1F1"}}>{returnCoords(img1).lng}</Text>
                    </Text>
                    <Text
                      style={{
                        fontFamily: 'Poppins-Regular',
                        fontSize: getResponsiveHeight(13),
                        color: '#CCCCCC',
                        marginTop: getResponsiveHeight(8),
                        marginBottom: getResponsiveHeight(8),
                      }}
                    >
                      Latitude: <Text style={{fontFamily: "Poppins-Medium", color: "#F1F1F1"}}>{returnCoords(img1).lat}</Text>
                    </Text>
                    <TouchableOpacity hitSlop={{top: getResponsiveHeight(10), bottom: getResponsiveHeight(10)}} onPress={() => {setShowMore(0)}}><Text style={{color: "#A9A9A9", fontFamily: "Poppins-Medium", fontSize: getResponsiveHeight(12), alignSelf: 'flex-start',}}>...less</Text></TouchableOpacity>
                  </View>
                  }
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
              {uniqueDates.length > 1 &&
                <>
                  <View style={{ ...styles.line, marginVertical: getResponsiveHeight(24) }}></View>
                  <View style={{ marginBottom: getResponsiveHeight(12) }}>
                    <TouchableOpacity
                      hitSlop={{ top: getResponsiveHeight(10), bottom: getResponsiveHeight(10) }}
                      style={{ flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start' }}
                      onPress={() => setDropdown2(true)}
                    >
                      {date2 ?
                        <Text style={{ ...styles.dateText }}>{timeConverter(date2).date} {timeConverter(date2).time}</Text>
                      : <Text style={{ ...styles.emptyDateText }}>Empty Date</Text>}
                      <View style={{ marginLeft: getResponsiveWidth(10) }}>
                        <EcoSnapDropDownArrow />
                      </View>
                    </TouchableOpacity>
                  </View>
                  {img2 && date2 &&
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
                          img={img2.imageLink}
                        />
                      </Pressable>
                      <Text style={{ ...styles.captionText, marginTop: getResponsiveHeight(12), position: !img1.caption && showMore === 2 ? "absolute" : "relative", opacity: !img1.caption && showMore === 2 ? 0 : 1 }}>
                        {img2.caption?.length > 0 && img2.caption}{showMore !== 2 && <Text onPress={() => {setShowMore(2)}} style={{color: "#A9A9A9", fontFamily: "Poppins-Medium", fontSize: getResponsiveHeight(12)}}>{" "}...more</Text>}
                      </Text>
                      {showMore === 2 && <View
                        style={{
                          marginTop: getResponsiveHeight(24),
                          width: deviceWidth,
                        }}
                      >
                        <Text
                          style={{
                            fontFamily: 'Poppins-Regular',
                            fontSize: getResponsiveHeight(13),
                            color: '#CCCCCC',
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
                          Date: <Text style={{fontFamily: "Poppins-Medium", color: "#F1F1F1"}}>{timeConverter(date2).date}</Text>
                        </Text>
                        <Text
                          style={{
                            fontFamily: 'Poppins-Regular',
                            fontSize: getResponsiveHeight(13),
                            color: '#CCCCCC',
                            marginTop: getResponsiveHeight(8),
                          }}
                        >
                          Timestamp: <Text style={{fontFamily: "Poppins-Medium", color: "#F1F1F1"}}>{timeConverter(date2).time}</Text>
                        </Text>
                        <Text
                          style={{
                            fontFamily: 'Poppins-Regular',
                            fontSize: getResponsiveHeight(13),
                            color: '#CCCCCC',
                            marginTop: getResponsiveHeight(8),
                          }}
                        >
                          Longitude: <Text style={{fontFamily: "Poppins-Medium", color: "#F1F1F1"}}>{returnCoords(img2).lng}</Text>
                        </Text>
                        <Text
                          style={{
                            fontFamily: 'Poppins-Regular',
                            fontSize: getResponsiveHeight(13),
                            color: '#CCCCCC',
                            marginTop: getResponsiveHeight(8),
                            marginBottom: getResponsiveHeight(8),
                          }}
                        >
                          Latitude: <Text style={{fontFamily: "Poppins-Medium", color: "#F1F1F1"}}>{returnCoords(img2).lat}</Text>
                        </Text>
                        <TouchableOpacity onPress={() => {setShowMore(0)}}><Text style={{color: "#A9A9A9", fontFamily: "Poppins-Medium", fontSize: getResponsiveHeight(12)}}>...less</Text></TouchableOpacity>
                      </View>
                      }
                    </View>
                  }
                  {(!img2 || !date2) && 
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
              <View style={{ height: getResponsiveHeight(120) }}></View>
            </Pressable>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </>
  );
};


export default GalleryStatic;
