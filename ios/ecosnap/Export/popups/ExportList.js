import { Image, Text, TouchableOpacity, View, Pressable } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { useUniversalState } from '../../../Context';
import { useGlobalState } from '../../Context';

import EcoBackArrow from '../../assets/icons/EcoBackArrow.svg';
import EcoExportDelete from '../../assets/icons/EcoExportDelete.svg';

import { LinearGradient } from 'expo-linear-gradient';
import SlideUp from '../../../universalComponents/SlideUp';
import EcoButton from '../../../ecoUI/EcoButton';
import { useDispatch } from 'react-redux';
import { startBuffering, stopBuffering } from '../../../slices/globalValuesSlice';
import { replaceExports } from '../../slices/snapDataSlice';


const ExportList = ({useExportHelpers}) => {
  const { setShowMainNav } = useGlobalState();
  const {
    stationData,
    deviceWidth,
    getResponsiveWidth,
    getResponsiveHeight,
    isTablet,
    timeConverter,
  } = useUniversalState();

  const {
    exports, setExports,
    filteredImages,
    exportState,
    setShowExportPopup,



    dirMap,



    print,



    styles,
  } = useExportHelpers 

  const dispatch = useDispatch();

  return (
    <SlideUp
      toggler={() => {
        setShowExportPopup(false);
        setShowMainNav(true);
      }}
      padding={true}
      zIndex={10}
    >
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          width: getResponsiveWidth(113),
          marginTop: getResponsiveHeight(28),
        }}
      >
        <TouchableOpacity
          onPress={() => {
            setShowExportPopup(false);
            setShowMainNav(true);
          }}
          style={{ width: getResponsiveWidth(24) }}
        >
          <EcoBackArrow />
        </TouchableOpacity>
        <Text style={{ ...styles.headerText, fontSize: getResponsiveHeight(18) }}>Export ({exports.length})</Text>
      </View>

      <View
        style={{
          marginVertical: getResponsiveHeight(20),
          borderBottomWidth: 1,
          borderBottomColor: 'rgba(204,204,204,0.6)',
        }}
      ></View>

      {exports.length === 0 &&
        <View
          style={{
            alignItems: 'center',
            marginTop: getResponsiveHeight(16),
          }}
        >
          <Text style={{ fontSize: getResponsiveHeight(14), fontFamily: 'Poppins-Italic', color: '#cccccc' }}>
            No photos selected for export
          </Text>
        </View>
      }

      <ScrollView
        style={{
          height:
            exports.length > 4 ?
              (getResponsiveHeight(84) + 40) * 4 + getResponsiveHeight(98)
            : (getResponsiveHeight(84) + 40) * exports.length + getResponsiveHeight(98),
        }}
      >
        <Pressable>
          {exports.map((item, idx) => {
            return filteredImages
              .filter((i) => i.archived !== true)
              .map((image, imgIDX) => {
                if (item.stationID === image.stationID && item.dir === image.dir && item.date === image.date)
                  return (
                    <View key={idx} style={{ paddingVertical: getResponsiveHeight(20), flexDirection: 'row' }}>
                      <Image
                        style={{
                          height: getResponsiveHeight(84),
                          width: getResponsiveWidth(171),
                          borderRadius: 7,
                          marginRight: getResponsiveWidth(16),
                        }}
                        source={{ uri: image.imageLink }}
                      />
                      <View
                        style={{
                          flexDirection: 'row',
                          alignItems: 'flex-start',
                          justifyContent: 'space-between',
                          flexDirection: 'column',
                          width: getResponsiveWidth(148),
                        }}
                      >
                        <Text style={{ ...styles.semiBold, marginBottom: getResponsiveHeight(24) }}>
                          {dirMap.find((i) => i.value === item.dir)?.label}
                        </Text>
                        <View>
                          <Text
                            numberOfLines={1}
                            style={{ ...styles.italicText, fontSize: getResponsiveHeight(11), marginBottom: getResponsiveHeight(4), maxWidth: getResponsiveWidth(129) }}
                          >
                            {stationData.find((station) => station.stationID === item.stationID).stationName}
                          </Text>
                          <Text style={{ ...styles.italicText, color: '#f1f1f1' }}>{timeConverter(item.date).date} {timeConverter(item.date).time}</Text>
                        </View>
                      </View>
                      <View style={{ justifyContent: 'center', alignItems: 'center' }}>
                        <TouchableOpacity
                          onPress={() =>
                            // setExports(
                            //   exports.filter(
                            //     (i) =>
                            //       i.stationID !== image.stationID || i.dir !== image.dir || i.date !== image.date
                            //   )
                            // )
                            dispatch(replaceExports(exports.filter(
                              (i) =>
                                i.stationID !== image.stationID || i.dir !== image.dir || i.date !== image.date
                            )))
                          }
                          style={{ justifyContent: 'center', alignItems: 'center', height: getResponsiveHeight(22) }}
                        >
                          <EcoExportDelete height={getResponsiveHeight(22)} />
                        </TouchableOpacity>
                      </View>
                    </View>
                  );
              });
          })}
          <View style={{ height: getResponsiveHeight(98) }}></View>
        </Pressable>
      </ScrollView>
      <LinearGradient
        start={[0, 0]}
        end={[0, 1]}
        colors={['transparent', '#222222']}
        style={{
          position: 'absolute',
          bottom: -1,
          left: 0,
          width: getResponsiveWidth(358),
          height: getResponsiveHeight(96),
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <EcoButton 
          subtext={'Reset'}
          color={'#3f3f3f'}
          width={isTablet ? 145 : 171}
          onPress={() => {
            setShowExportPopup(false);
            //setExports([]);
            dispatch(replaceExports([]));
            setShowMainNav(true);
          }}
        />
        <EcoButton
          subtext='Export'
          onPress={async () => {
            dispatch(startBuffering());
            await print(exportState);
            setShowExportPopup(false);
            dispatch(stopBuffering());
          }}
          disabled={!exports.length}
          width={isTablet ? 145 : 171}
          color= {exports.length ? '#76B1CC' : '#3F3F3F'}
          textColor={exports.length ? '#f1f1f1' : '#727272'}
        />
      </LinearGradient>
    </SlideUp>
  )
}

export default ExportList;