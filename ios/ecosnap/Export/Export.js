import { Text, TouchableOpacity, View, Pressable, FlatList } from 'react-native';
import { useUniversalState } from '../../Context';
import { shareAsync } from 'expo-sharing';
import { useGlobalState } from '../Context';
import { gridArea } from '../../layoutHelpers';
import Canvas from 'react-native-canvas';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import { ScrollView } from 'react-native-gesture-handler';

import EcoLeave from '../assets/icons/EcoLeave.svg';
import EcoFilter from '../assets/icons/EcoFilter.svg';
import EcoDownload from '../assets/icons/EcoDownload.svg';
import EcoPreview from '../assets/icons/EcoPreview.svg';
import EcoBackArrow from '../assets/icons/EcoBackArrow.svg';

import Pdf from 'react-native-pdf';
import ImageLoader from '../../universalComponents/ImageLoader';
import useExportHelpers from './useExportHelper';
import ExportList from './popups/ExportList';
import Filter from './popups/Filter';

const Export = () => {
  const { setShowMainNav, setLeaving } = useGlobalState();
  const {
    stationData,
    deviceHeight,
    deviceWidth,
    getPixelsFromRow,
    getResponsiveWidth,
    getResponsiveHeight,
    setBuffering,
  } = useUniversalState();

  const helpers = useExportHelpers();
  const {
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

  return (
    <View style={{ ...gridArea(844, 9, [0, 0, 844, 9]) }}>
      {pdfUri.length === 0 &&
        <>
          {!showFilter &&
            <View style={{ ...gridArea(844, 9, [0, 1, 844, 8]) }}>
              <View
                style={{
                  backgroundColor: '#F1F1F1',
                  marginTop: 68,
                  marginRight: -8,
                  borderRadius: 999,
                  alignSelf: 'flex-end',
                  alignItems: 'flex-start',
                }}
              >
                <Text style={{ fontFamily: 'Poppins-SemiBold', fontSize: 10 }}> {exports.length} </Text>
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <TouchableOpacity onPress={() => setLeaving(true)} style={{ width: 39 }}>
                    <EcoLeave />
                  </TouchableOpacity>
                  <Text style={{ ...styles.headerText }}>Export</Text>
                </View>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <TouchableOpacity
                    onPress={async () => {
                      setBuffering(true);
                      setExportState(true);
                      await print(true);
                      setShowMainNav(false);
                      setBuffering(false);
                    }}
                    style={{ marginRight: 20 }}
                  >
                    <EcoPreview />
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => {
                      setShowExportPopup(true);
                      setShowMainNav(false);
                      setExportState(false);
                    }}
                  >
                    <EcoDownload />
                  </TouchableOpacity>
                </View>
              </View>

              <View>
                <Text style={{ ...styles.italicText, marginLeft: 39, marginTop: 12 }}>
                  Select photos to export.
                </Text>
              </View>

              <View
                style={{ borderBottomWidth: 1, borderBottomColor: '#5a5a5a', marginTop: 20, marginBottom: 24 }}
              ></View>

              <View
                style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}
              >
                <TouchableOpacity onPress={() => handleCheckAll()}>
                  <Text style={{ ...styles.semiBold, color: '#93ddff' }}>
                    Select All {exports.length > 1 ? `(${exports.length})` : null}
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={{ flexDirection: 'row', alignItems: 'center' }}
                  onPress={() => {
                    setShowFilter(true);
                    setShowMainNav(false);
                  }}
                >
                  <Text style={{ ...styles.semiBold, color: '#93ddff', marginRight: 8 }}>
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
                    (image.archived === undefined || !image.archived)
                ).length > 0
              ) &&
                <FlatList
                  initialNumToRender={3}
                  maxToRenderPerBatch={2}
                  onEndReachedThreshold={0.1}
                  data={stationData
                    .map((station, idx) => {
                      return filteredImages
                        .filter(
                          (image) =>
                            image.stationID === station.stationID && (image.archived === undefined || !image.archived)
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
                        style={{ borderBottomWidth: 1, borderBottomColor: '#5a5a5a', paddingVertical: 20 }}
                      >
                        <Pressable onPress={() => handleCheck(image.date, image.dir, idx)}>
                          <ImageLoader
                            style={{
                              height: 159,
                              width: deviceWidth - getResponsiveWidth(32),
                              borderRadius: 7,
                              marginBottom: 12,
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
                            img={image.image}
                          />
                          <View
                            style={{
                              flexDirection: 'row',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                            }}
                          >
                            <View>
                              <Text style={{ ...styles.semiBold, marginBottom: 16 }}>
                                {dirMap.find((i) => i.value === image.dir)?.label}
                              </Text>
                              <Text
                                numberOfLines={1}
                                style={{
                                  ...styles.italicText,
                                  fontSize: 11,
                                  marginBottom: 4,
                                  maxWidth: deviceWidth * 0.8,
                                }}
                              >
                                {station.stationName}
                              </Text>
                              <Text style={{ ...styles.italicText, color: '#f1f1f1' }}>{image.date}</Text>
                            </View>
                            <View
                              style={{
                                width: 28,
                                height: 28,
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
                                  style={{ backgroundColor: '#76B1CC', borderRadius: 9999, width: 18, height: 18 }}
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
                    (image.archived === undefined || !image.archived)
                ).length === 0
              ) && 
                <View style={{ height: getResponsiveHeight(520), alignItems: 'center', justifyContent: 'center' }}>
                  <Text style={{ fontSize: getResponsiveHeight(20), fontFamily: 'Poppins-Italic', color: '#F1F1F1' }}>
                    No photos available
                  </Text>
                </View>
              }
              <Canvas ref={canvasRef} />
            </View>
          }
          {showFilter && <Filter useExportHelpers={helpers} />}
        </>
      }
      {pdfUri.length > 0 && <>
          {
            <View style={{ ...gridArea(844, 9, [0, 0, 844, 9]) }}>
              <View style={{ ...gridArea(844, 9, [68, 1, 844, 8]) }}>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <TouchableOpacity
                      onPress={() => {
                        setPdfUri('');
                        setShowMainNav(true);
                      }}
                      style={{ width: 32 }}
                    >
                      <EcoBackArrow />
                    </TouchableOpacity>
                    <Text style={{ ...styles.headerText }}>Preview</Text>
                  </View>
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <TouchableOpacity
                      onPress={async () => await shareAsync(pdfUri, { UTI: '.pdf', mimeType: 'application/pdf' })}
                    >
                      <EcoDownload />
                    </TouchableOpacity>
                  </View>
                </View>
              </View>

              <ScrollView
                style={{
                  position: 'absolute',
                  top: getPixelsFromRow(130),
                  left: 0,
                  height: getPixelsFromRow(714),
                  width: deviceWidth,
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

      <View style={{ opacity: 0 }}>
        <MapView provider={PROVIDER_GOOGLE} mapType='satellite' ref={(ref) => (mapRef.current = ref)}>
          <Marker coordinate={curMapCoord ? { latitude: curMapCoord[0], longitude: curMapCoord[1] } : { latitude: 0, longitude: 0 }} />
        </MapView>
      </View>
    </View>
  );
};


export default Export;
