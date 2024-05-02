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
  
  
const ManualPage = ({useUploadHelpers}) => {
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
        setClearing,
        showDatePicker, setShowDatePicker,
        manualDate, setManualDate,
        progress,
        files,
        manualStationObj,
        manualImageObj,
  
  
        dirs,
        parseManualPic,
        handleImgUpload,
        setDate,
        confirmManualDate,
  
  
        styles
    } = useUploadHelpers;
  
    return (
        <View style={showDatePicker ? { ...gridArea(844, 9, [0, 0, 844, 9]) } : { ...gridArea(844, 9, [170, 0, 844, 9]) }}>
            <View
            style={{
                ...(showDatePicker ? gridArea(844, 9, [212, 1, 844, 8]) : gridArea(844, 9, [42, 1, 844, 8])),
                height: deviceHeight * 0.74,
            }}
            >
            <TouchableOpacity
                style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 20, alignSelf: 'flex-start' }}
                onPress={() => setShowDatePicker(true)}
            >
                {manualDate.length ?
                <Text style={{ color: '#ededed', fontFamily: 'Poppins-SemiBold', fontSize: 16 }}>{manualDate}</Text>
                : <Text style={{ ...styles.emptyDateText }}>Select a Date</Text>}
                <View style={{ marginLeft: 10 }}>
                <EcoManualDateEdit />
                </View>
            </TouchableOpacity>
            <ScrollView>
                <Pressable>
                {dirs.map(({ label, value }, idx) => {
                    return (
                    <View style={{marginBottom: getResponsiveHeight(16)}} key={idx}>
                        {progress[value].image.length > 0 &&
                            <View>
                                <Image
                                source={{ uri: progress[value].image }}
                                style={{ width: deviceWidth - 32, height: 159, borderRadius: 7 }}
                                />
                                <View
                                style={{
                                    flexDirection: 'row',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    marginBottom: 40,
                                    marginTop: 8,
                                }}
                                >
                                <Text style={{ ...styles.directionText }}>{label}</Text>
                                <TouchableOpacity onPress={() => parseManualPic(value)}>
                                    <Text style={{ color: '#98c93c', fontFamily: 'Poppins-SemiBold', fontSize: 14 }}>
                                    Replace
                                    </Text>
                                </TouchableOpacity>
                                </View>
                            </View>
                        }
                        {progress[value].image.length === 0 &&
                            <TouchableOpacity onPress={() => parseManualPic(value)}>
                                <View style={{ ...styles.manualPhotoSelect, marginBottom: 16 }}>
                                <Text style={{ color: '#F1F1F1', fontSize: 14, fontFamily: 'Poppins-Regular' }}>{label}</Text>
                                <View>
                                    <EcoCirclePlus />
                                </View>
                                </View>
                            </TouchableOpacity>
                        }
                    </View>
                    );
                })}
                {files.length > 0 &&
                    <View style={{ height: getPixelsFromRow(108) }}></View>
                }
                </Pressable>
            </ScrollView>
            </View>
            {files.length > 0 &&
                <TwoButtonGradient
                    height={108}
                    rightBackground={files.length === 8 && manualDate.length ? '#98c93c' : '#5e5e5e'}
                    rightDisabled={files.length !== 8 || !manualDate.length}
                    leftText='Clear All'
                    rightText='Upload'
                    rightColor={files.length === 8 && manualDate.length ? '#f1f1f1' : '#ABABAB'}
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
                        textStyle={{ color: '#ededed', fontFamily: 'Poppins-Medium', fontSize: 15 }}
                        selectedDayStyle={{ backgroundColor: '#98c93c' }}
                        selectedDayTextStyle={{ color: '#ededed', fontFamily: 'Poppins-SemiBold', fontSize: 15 }}
                        monthTitleStyle={{ color: '#f1f1f1', fontFamily: 'Poppins-SemiBold', fontSize: 16 }}
                        yearTitleStyle={{ color: '#f1f1f1', fontFamily: 'Poppins-SemiBold', fontSize: 16 }}
                        todayBackgroundColor='#1e1e1e'
                        todayTextStyle={{ color: '#ededed', fontFamily: 'Poppins-Medium', fontSize: 15 }}
                    />
                    <View
                        style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        paddingHorizontal: 16,
                        zIndex: 40,
                        marginTop: 28,
                        }}
                    >
                        <TouchableOpacity
                        style={{
                            ...styles.grayButton,
                            width: deviceWidth / 2 - 24,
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
                            width: deviceWidth / 2 - 24,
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
    )
}

export default ManualPage;