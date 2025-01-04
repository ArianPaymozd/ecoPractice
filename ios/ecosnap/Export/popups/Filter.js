import { Text, TouchableOpacity, View } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { useUniversalState } from '../../../Context';
import { useGlobalState } from '../../Context';
import CalendarPicker from 'react-native-calendar-picker';

import EcoBackArrow from '../../assets/icons/EcoBackArrow.svg';
import EcoDownArrow from '../../assets/icons/EcoDownArrow.svg';

import SlideUp from '../../../universalComponents/SlideUp';
import SvgButton from '../../../ecoUI/SvgButton';

const Filter = ({useExportHelpers}) => {
  const { setShowMainNav, dirInfo, } = useGlobalState();
  const {
    stationData,
    deviceWidth,
    getResponsiveWidth,
    getResponsiveHeight,
  } = useUniversalState();

  const {
    setShowFilter,
    filterState,
    selectedDate,
    selectedDirs,
    selectedStations, setSelectedStations,
    maxNum,



    directions,



    clearFilters,
    restoreFilters,
    applyFilters,
    openDate,
    openDir,
    openStation,
    setDate,
    setDirs,
    setStations,



    styles,
    stationButtonStyle,
    dirButtonStyle,
  } = useExportHelpers 

  return (
    <SlideUp
      toggler={() => {
        restoreFilters();
        setShowFilter(false);
        setShowMainNav(true);
      }}
    >
      <View
        style={{
          alignItems: 'center',
          flexDirection: 'row',
          marginTop: getResponsiveHeight(28),
          paddingHorizontal: getResponsiveWidth(16),
        }}
      >
        <SvgButton
          onPress={() => {
            restoreFilters();
            setShowFilter(false);
            setShowMainNav(true);
          }}
          style={{ marginRight: getResponsiveWidth(14) }}
        >
          <EcoBackArrow />
        </SvgButton>
        <Text style={{ fontSize: getResponsiveHeight(18), fontFamily: 'Poppins-SemiBold', color: '#f1f1f1' }}>Filter</Text>
      </View>
      <View style={{ ...styles.line, paddingBottom: getResponsiveHeight(20) }}></View>

      {filterState === 'date' &&
        <View
          style={{
            paddingVertical: getResponsiveHeight(20),
            borderBottomWidth: 1,
            borderBottomColor: '#5a5a5a',
            paddingHorizontal: getResponsiveWidth(16),
          }}
        >
          <TouchableOpacity
            onPress={() => openDate()}
            style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}
          >
            <Text style={{ color: '#ededed', fontSize: getResponsiveHeight(15), fontFamily: 'Poppins-Medium' }}>Date</Text>
            <EcoDownArrow style={{ transform: [{ rotate: '180deg' }] }} />
          </TouchableOpacity>
          {!selectedDate ? null : (
            <Text style={{ ...styles.italicText, color: '#cccccc', fontSize:getResponsiveHeight(13), marginTop:getResponsiveHeight(16) }}>
              Selected: {selectedDate}
            </Text>
          )}

          <View style={{ marginTop: getResponsiveHeight(28) }}>
            <CalendarPicker
              initialDate={selectedDate ? selectedDate : new Date()}
              selectedStartDate={selectedDate ? selectedDate : new Date()}
              onDateChange={setDate}
              textStyle={{ color: '#ededed', fontFamily: 'Poppins-Medium', fontSize: getResponsiveHeight(15) }}
              selectedDayStyle={{ backgroundColor: '#76b1cc' }}
              selectedDayTextStyle={{ color: '#ededed', fontFamily: 'Poppins-SemiBold', fontSize: getResponsiveHeight(15) }}
              monthTitleStyle={{ color: '#f1f1f1', fontFamily: 'Poppins-SemiBold', fontSize: getResponsiveHeight(16) }}
              yearTitleStyle={{ color: '#f1f1f1', fontFamily: 'Poppins-SemiBold', fontSize: getResponsiveHeight(16) }}
              todayBackgroundColor='#1e1e1e'
              todayTextStyle={{ color: '#ededed', fontFamily: 'Poppins-Medium', fontSize: getResponsiveHeight(15) }}
            />
          </View>
        </View>
      }
      {filterState !== 'date' && 
        <View>
          <TouchableOpacity
            onPress={() => openDate()}
            style={{
              borderBottomWidth: 1,
              borderBottomColor: '#5a5a5a',
              paddingVertical: getResponsiveHeight(20),
              paddingHorizontal: getResponsiveWidth(16),
            }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <Text style={{ color: '#ededed', fontSize: getResponsiveHeight(15), fontFamily: 'Poppins-Medium' }}>Date</Text>
              <EcoDownArrow />
            </View>
            {!selectedDate ? null : (
              <Text style={{ ...styles.italicText, color: '#cccccc', fontSize: getResponsiveHeight(13), marginTop: getResponsiveHeight(16) }}>
                Selected: {selectedDate}
              </Text>
            )}
          </TouchableOpacity>
        </View>
      }
      {filterState === 'dir' &&
        <View
          style={{
            paddingVertical: getResponsiveHeight(20),
            borderBottomWidth: 1,
            borderBottomColor: '#5a5a5a',
            paddingHorizontal: getResponsiveWidth(16),
          }}
        >
          <TouchableOpacity
            onPress={() => openDir()}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: selectedDirs.length === 0 ? getResponsiveHeight(28) : 0,
            }}
          >
            <Text style={{ color: '#ededed', fontSize: getResponsiveHeight(15), fontFamily: 'Poppins-Medium' }}>Direction</Text>
            <EcoDownArrow style={{ transform: [{ rotate: '180deg' }] }} />
          </TouchableOpacity>
          {selectedDirs.length === 0 ? null : (
            <Text style={{ ...styles.italicText, color: '#cccccc', fontSize: getResponsiveHeight(13), marginTop: getResponsiveHeight(16), marginBottom: getResponsiveHeight(28) }}>
              Selected: {selectedDirs.join(', ')}
            </Text>
          )}

          <View style={{ height: getResponsiveHeight(130), flexWrap: 'wrap', flexDirection: 'row' }}>
            {dirInfo[maxNum].map((i, idx) => {
              const dir = i.value;
              return (
                <TouchableOpacity
                  key={idx}
                  onPress={() => {
                    setDirs(dir);
                  }}
                >
                  <View
                    style={{
                      ...dirButtonStyle,
                      backgroundColor: selectedDirs.includes(dir) ? '#76b1cc' : '#3f3f3f',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Text
                      style={{
                        ...styles.medium,
                        fontSize: getResponsiveHeight(15),
                        color: selectedDirs.includes(dir) ? '#f1f1f1' : '#cccccc',
                      }}
                    >
                      {dir}
                    </Text>
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      }
      {filterState !== 'dir' && maxNum !== 1 && 
        <View>
          <TouchableOpacity
            onPress={() => openDir()}
            style={{
              borderBottomWidth: 1,
              borderBottomColor: '#5a5a5a',
              paddingVertical: getResponsiveHeight(20),
              paddingHorizontal: getResponsiveWidth(16),
            }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <Text style={{ color: '#ededed', fontSize: getResponsiveHeight(15), fontFamily: 'Poppins-Medium' }}>Direction</Text>
              <EcoDownArrow />
            </View>
            {selectedDirs.length === 0 ? null : (
              <Text style={{ ...styles.italicText, color: '#cccccc', fontSize: getResponsiveHeight(13), marginTop: getResponsiveHeight(12) }}>
                Selected: {selectedDirs.join(', ')}
              </Text>
            )}
          </TouchableOpacity>
        </View>
      }

      {filterState === 'station' &&
        <View style={{ paddingHorizontal: getResponsiveWidth(16) }}>
          <View>
            <TouchableOpacity onPress={() => openStation()} style={{ paddingVertical: getResponsiveHeight(20) }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                <Text style={{ color: '#ededed', fontSize: getResponsiveHeight(15), fontFamily: 'Poppins-Medium' }}>Photo Station(s)</Text>
                <EcoDownArrow />
              </View>
            </TouchableOpacity>
          </View>
          <ScrollView
            style={{
              width: deviceWidth,
              height:
                (stationData.length > 15 ? Math.ceil(15 / 3) * getResponsiveHeight(52) : Math.ceil(stationData.length / 3) * getResponsiveHeight(34)) +
                getResponsiveHeight(20),
            }}
          >
            {selectedStations.length > 0 && 
              <Text style={{ ...styles.italicText, color: '#cccccc', fontSize: getResponsiveHeight(13), marginBottom: getResponsiveHeight(12) }}>
                Selected:{' '}
                {selectedStations.map((id, idx) => {
                  const station = stationData.find((i) => i.stationID === id);
                  return selectedStations[selectedStations.length - 1] === station.stationID ?
                      station.stationName
                    : `${station.stationName}, `;
                })}
              </Text>
            }
            <View
              style={{
                flexWrap: 'wrap',
                flexDirection: 'row',
              }}
            >
              <TouchableOpacity
                onPress={() => {
                  if (selectedStations.length === stationData.length) {
                    setSelectedStations([]);
                  } else {
                    const all = [];
                    for (const station of stationData) {
                      all.push(station.stationID);
                    }
                    setSelectedStations(all);
                  }
                }}
              >
                <View
                  style={{
                    ...stationButtonStyle,
                    backgroundColor: selectedStations.length === stationData.length ? '#76b1cc' : '#3f3f3f',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Text
                    style={{
                      color: selectedStations.length === stationData.length ? '#f1f1f1' : '#cccccc',
                      fontSize: getResponsiveHeight(14),
                      fontFamily: 'Poppins-SemiBold',
                    }}
                  >
                    {selectedStations.length === stationData.length ? 'Deselect' : 'All'}
                  </Text>
                </View>
              </TouchableOpacity>
              {stationData
                .filter((i) => i.archived !== true && i.stationName.length > 0)
                .map((station, idx) => {
                  return (
                    <TouchableOpacity
                      key={idx}
                      onPress={() => {
                        setStations(station.stationID);
                      }}
                    >
                      <View
                        style={{
                          ...stationButtonStyle,
                          backgroundColor: selectedStations.includes(station.stationID) ? '#76b1cc' : '#3f3f3f',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <Text
                          style={{
                            color: selectedStations.length === stationData.length ? '#f1f1f1' : '#cccccc',
                            fontSize: getResponsiveHeight(14),
                            fontFamily: 'Poppins-SemiBold',
                          }}
                          numberOfLines={1}
                        >
                          {station.stationName}
                        </Text>
                      </View>
                    </TouchableOpacity>
                  );
                })}
            </View>
          </ScrollView>
        </View>
      }
      {filterState !== 'station' && 
        <View>
          <TouchableOpacity
            onPress={() => openStation()}
            style={{ paddingVertical: getResponsiveHeight(20), paddingHorizontal: getResponsiveWidth(16) }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <Text style={{ color: '#ededed', fontSize: getResponsiveHeight(15), fontFamily: 'Poppins-Medium' }}>Photo Station(s)</Text>
              <EcoDownArrow />
            </View>
            {selectedStations.length === 0 ? null : (
              <Text style={{ ...styles.italicText, color: '#cccccc', fontSize: getResponsiveHeight(13), marginTop: getResponsiveHeight(12) }}>
                Selected:{' '}
                {stationData.map((station, idx) => {
                  if (selectedStations.includes(station.stationID))
                    return selectedStations[selectedStations.length - 1] === station.stationID ?
                        station.stationName
                      : `${station.stationName}, `;
                })}
              </Text>
            )}
          </TouchableOpacity>
        </View>
      }
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          paddingVertical: getResponsiveHeight(44),
          paddingHorizontal: getResponsiveWidth(16),
        }}
      >
        <TouchableOpacity
          onPress={() => clearFilters()}
          style={{
            ...styles.grayButton,
            width: getResponsiveWidth(171),
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Text style={{ ...styles.buttonText }}>Clear</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => applyFilters()}
          disabled={selectedDate === null && selectedDirs.length === 0 && selectedStations.length === 0}
          style={[
            selectedDate === null && selectedDirs.length === 0 && selectedStations.length === 0 ?
              styles.grayButton
            : styles.blueButton,
            {
              width: getResponsiveWidth(171),
              alignItems: 'center',
              justifyContent: 'center',
            },
          ]}
        >
          <Text
            style={[
              selectedDate === null && selectedDirs.length === 0 && selectedStations.length === 0 ?
                styles.disabledText
              : styles.buttonText,
            ]}
          >
            Apply
          </Text>
        </TouchableOpacity>
      </View>
    </SlideUp>
  );

}
export default Filter;