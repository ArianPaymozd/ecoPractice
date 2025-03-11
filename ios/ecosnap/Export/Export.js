import { Text, TouchableOpacity, View, Pressable, Platform } from 'react-native';
import { useUniversalState } from '../../Context';
import { shareAsync } from 'expo-sharing';
import { useGlobalState } from '../Context';
import { gridArea } from '../../layoutHelpers';
import Canvas from 'react-native-canvas';
import MapView, { Marker, PROVIDER_DEFAULT, PROVIDER_GOOGLE } from 'react-native-maps';
import { FlatList, ScrollView } from 'react-native-gesture-handler';
import { replacePopupMsg } from '../../slices/globalValuesSlice';
import { useDispatch } from "react-redux";
import { replaceExports } from '../slices/snapDataSlice';

import EcoLeave from '../assets/icons/EcoLeave.svg';
import EcoFilter from '../assets/icons/EcoFilter.svg';
import EcoDownload from '../assets/icons/EcoDownload.svg';
import EcoPreview from '../assets/icons/EcoPreview.svg';
import EcoBackArrow from '../assets/icons/EcoBackArrow.svg';
import EcoSnapLogo from '../assets/images/EcoSnapLogo.svg';

import Pdf from 'react-native-pdf';
import ImageLoader from '../../universalComponents/ImageLoader';
import useExportHelpers from './useExportHelper';
import ExportList from './popups/ExportList';
import Filter from './popups/Filter';
import SvgButton from '../../ecoUI/SvgButton';

const Export = () => {
  const { setShowMainNav, setLeaving } = useGlobalState();
  const {
    stationData,
    deviceHeight,
    deviceWidth,
    getPixelsFromRow,
    getResponsiveWidth,
    getResponsiveHeight,
    timeConverter,
  } = useUniversalState();

  const helpers = useExportHelpers();
  const {
    //exports, setExports,
    exports,
    pdfUri, setPdfUri,
    showFilter, setShowFilter,
    selectedStations,
    filteredImages,
    curMapCoord,
    setExportState,
    showExportPopup, setShowExportPopup,
    filterTotalState,



    canvasRef,
    mapRef,



    dirMap,



    print,



    handleCheck,
    handleCheckAll,



    styles,
  } = helpers 

  const dispatch = useDispatch()

  return (
    <View style={{ ...gridArea(844, 9, [0, 0, 844, 9]) }}>
      {pdfUri.length === 0 &&
        <>
          {!showFilter &&
            <View style={{ paddingHorizontal: getResponsiveWidth(16) }}>
              <View
                style={{
                  backgroundColor: '#F1F1F1',
                  marginTop: getResponsiveHeight(60),
                  marginRight: getResponsiveWidth(-8),
                  borderRadius: 999,
                  alignSelf: 'flex-end',
                  alignItems: 'flex-start',
                }}
              >
                <Text style={{ fontFamily: 'Poppins-SemiBold', fontSize: getResponsiveHeight(10) }}> {exports.length} </Text>
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <SvgButton 
                    onPress={() => setLeaving(true)} 
                    style={{ marginRight: getResponsiveWidth(18) }}
                  >
                    <EcoLeave />
                  </SvgButton>
                  <Text style={{ ...styles.headerText }}>Export</Text>
                </View>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <SvgButton
                    hitSlop={getResponsiveHeight(8)}
                    onPress={() => {
                      print(true);
                    }}
                    style={{ marginRight: getResponsiveWidth(20) }}
                  >
                    <EcoPreview />
                  </SvgButton>
                  <SvgButton
                    hitSlop={getResponsiveHeight(8)}
                    onPress={() => {
                      setShowExportPopup(true);
                      setShowMainNav(false);
                      setExportState(false);
                    }}
                  >
                    <EcoDownload />
                  </SvgButton>
                </View>
              </View>

              <View>
                <Text style={{ ...styles.italicText, marginLeft: getResponsiveWidth(39), marginTop: getResponsiveHeight(12) }}>
                  Select photos to export.
                </Text>
              </View>

              <View
                style={{ borderBottomWidth: 1, borderBottomColor: '#5a5a5a', marginTop: getResponsiveHeight(20), marginBottom: getResponsiveHeight(24) }}
              ></View>

              <View
                style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: getResponsiveHeight(4) }}
              >
                {filteredImages.length === exports.length && filteredImages.length > 0 ?
                  <TouchableOpacity 
                  hitSlop={getResponsiveHeight(10)} 
                    onPress = {() => 
                    // {setExports([]);
                    //   //dispatch(replacePopupMsg({message: `unselected filtered, exports, ===: ${filteredImages.length} ${exports.length} ${filteredImages.length===exports.length}`, success: true}));
                    // }}>
                    {
                      dispatch(replaceExports([]));
                      //dispatch(replacePopupMsg({message: `unselected filtered, exports, ===: ${filteredImages.length} ${exports.length} ${filteredImages.length===exports.length}`, success: true}));
                    }}>
                    <Text style={{ ...styles.semiBold, color: '#93ddff' }}>
                      Unselect All {filteredImages.length === exports.length ? `(${exports.length})` : null}
                    </Text>
                  </TouchableOpacity>
                  :
                  <TouchableOpacity hitSlop={
                    getResponsiveHeight(10)} 
                    onPress={() => 
                    {handleCheckAll();
                    //dispatch(replacePopupMsg({message: `selected filtered, exports, ===: ${filteredImages.length} ${exports.length} ${filteredImages.length===exports.length}`, success: true}));
                    }}>
                    <Text style={{ ...styles.semiBold, color: '#93ddff' }}>
                      Select All {exports.length < filteredImages.length && exports.length > 0 ? `(${exports.length})` : null}
                    </Text>
                  </TouchableOpacity>
                }
                <TouchableOpacity
                  hitSlop={getResponsiveHeight(10)}
                  style={{ flexDirection: 'row', alignItems: 'center' }}
                  onPress={() => {
                    setShowFilter(true);
                    setShowMainNav(false);
                  }}
                >
                  <Text style={{ ...styles.semiBold, color: '#93ddff', marginRight: getResponsiveWidth(8) }}>
                    {/* Filter {filterTotalState} */}
                    Filter{filterTotalState ? ` (${filterTotalState})` : null}
                  </Text>
                  <EcoFilter />
                </TouchableOpacity>
              </View>
              {(
                filteredImages.filter(
                  (image) =>
                    (!selectedStations.length || selectedStations.includes(image.stationID)) &&
                    (image.archived !== true)
                ).length > 0
              ) &&
                <FlatList
                  style={{ height: getResponsiveHeight(500) }}
                  initialNumToRender={3}
                  maxToRenderPerBatch={2}
                  onEndReachedThreshold={0.1}
                  data={stationData
                    .map((station, idx) => {
                      return filteredImages
                        .filter(
                          (image) =>
                            image.stationID === station.stationID && (image.archived !== true)
                        )
                        .map((image, imgIDX) => {
                          if (image.stationID === station.stationID) {
                            return { station: station, image: image, idx: idx, imgIDX: imgIDX };
                          }
                        });
                    })
                    .flat(1)}
                  renderItem={({ item }) => {
                    if (!item) return null;
                    const { station, image, idx, imgIDX } = item;
                    return (
                      <View
                        key={idx + imgIDX}
                        style={{ borderBottomWidth: 1, borderBottomColor: '#5a5a5a', paddingVertical: getResponsiveHeight(20) }}
                      >
                        <Pressable onPress={() => handleCheck(image.date, image.dir, image.stationID)}>
                          <ImageLoader
                            style={{
                              height: getResponsiveHeight(159),
                              width: deviceWidth - getResponsiveWidth(32),
                              borderRadius: 7,
                              marginBottom: getResponsiveHeight(12),
                              borderColor: '#76B1CC',
                              borderWidth:
                                (
                                  !exports.some(
                                    (item) =>
                                      (item.dir === image.dir) &
                                      (item.date === image.date) &
                                      (item.stationID === image.stationID)
                                  )
                                ) ?
                                  0
                                : 2.75,
                            }}
                            img={image.imageLink}
                          />
                          <View
                            style={{
                              flexDirection: 'row',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                            }}
                          >
                            <View>
                              <Text style={{ ...styles.semiBold, marginBottom: getResponsiveHeight(16) }}>
                                {dirMap.find((i) => i.value === image.dir)?.label}
                              </Text>
                              <Text
                                numberOfLines={1}
                                style={{
                                  ...styles.italicText,
                                  fontSize: getResponsiveHeight(11),
                                  marginBottom: getResponsiveHeight(4),
                                  maxWidth: getResponsiveWidth(281),
                                }}
                              >
                                {station.stationName}
                              </Text>
                              <Text style={{ ...styles.italicText, color: '#f1f1f1' }}>{timeConverter(image.date).date} {timeConverter(image.date).time}</Text>
                            </View>
                            <View
                              style={{
                                width: getResponsiveHeight(28),
                                height: getResponsiveHeight(28),
                                borderRadius: 9999,
                                borderColor:
                                  (
                                    !exports.some(
                                      (item) =>
                                        (item.dir === image.dir) &
                                        (item.date === image.date) &
                                        (item.stationID === image.stationID)
                                    )
                                  ) ?
                                    'rgba(204,204,204,0.8)'
                                  : '#76B1CC',
                                borderWidth:
                                  (
                                    !exports.some(
                                      (item) =>
                                        (item.dir === image.dir) &
                                        (item.date === image.date) &
                                        (item.stationID === image.stationID)
                                    )
                                  ) ?
                                    1.75
                                  : 2,
                                alignItems: 'center',
                                justifyContent: 'center',
                              }}
                            >
                              {(
                                !exports.some(
                                  (item) =>
                                    (item.dir === image.dir) &
                                    (item.date === image.date) &
                                    (item.stationID === image.stationID)
                                )
                              ) ?
                                null
                              : <View
                                  style={{ backgroundColor: '#76B1CC', borderRadius: 9999, width:getResponsiveHeight(18), height:getResponsiveHeight(18) }}
                                ></View>}
                            </View>
                          </View>
                        </Pressable>
                      </View>
                    );
                  }}
                />
              }
              {(
                filteredImages.filter(
                  (image) =>
                    (!selectedStations.length || selectedStations.includes(image.stationID)) &&
                    (image.archived !== true)
                ).length === 0
              ) && 
                <View style={{ height: getResponsiveHeight(520), alignItems: 'center', justifyContent: 'center' }}>
                  <Text style={{ fontSize: getResponsiveHeight(20), fontFamily: 'Poppins-Italic', color: '#F1F1F1' }}>
                    No photos available
                  </Text>
                </View>
              }
            </View>
          }
          {showFilter && <Filter useExportHelpers={helpers} />}
        </>
      }
      {pdfUri.length > 0 && <>
          {
            <View style={{ ...gridArea(844, 9, [0, 0, 844, 9]) }}>
              <View style={{ marginTop: getResponsiveHeight(60), paddingHorizontal: getResponsiveWidth(16) }}>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <SvgButton
                      onPress={() => {
                        setPdfUri('');
                        setShowMainNav(true);
                      }}
                      style={{ marginRight: getResponsiveWidth(16) }}
                    >
                      <EcoBackArrow />
                    </SvgButton>
                    <Text style={{ ...styles.headerText }}>ecoSnap™  Preview</Text>
                  </View>
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <SvgButton
                      onPress={async () => await shareAsync(pdfUri, { UTI: '.pdf', mimeType: 'application/pdf' })}
                    >
                      <EcoDownload 
                        height={getResponsiveHeight(18)}
                        width={getResponsiveWidth(18)}
                      />
                    </SvgButton>
                  </View>
                </View>
              </View>

              <ScrollView
                style={{
                  position: 'absolute',
                  top: getPixelsFromRow(100),
                  left: 0,
                  height: getPixelsFromRow(714),
                  width: deviceWidth,
                  zIndex: 100000000
                }}
              >
                <Pressable>
                  <Pdf source={{ uri: pdfUri }} style={{ height: deviceHeight }} />
                </Pressable>
              </ScrollView>
            </View>
          }
        </>
      }
      {showExportPopup && <ExportList useExportHelpers={helpers} />}
        <View style={{ opacity: 0, left: deviceWidth }}>
          <MapView
            style={{
              width: '100%',
              height: '100%',
            }} provider={Platform.OS === 'ios' ? PROVIDER_DEFAULT : PROVIDER_GOOGLE} mapType='satellite' ref={(ref) => (mapRef.current = ref)}>
            <Marker coordinate={curMapCoord  ? { latitude: curMapCoord[0], longitude: curMapCoord[1] } : { latitude: 0, longitude: 0 }} />
          </MapView>
        </View>
      
        <Canvas ref={(ref) => {canvasRef.current = ref}} />
    </View>
  );
};


export default Export;
