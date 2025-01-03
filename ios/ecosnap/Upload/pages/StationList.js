import {
    Pressable,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import React from 'react';
import { useGlobalState } from '../../Context';
import { useUniversalState } from '../../../Context';
import { gridArea } from '../../../layoutHelpers';

import EcoForwardArrow from '../../assets/icons/EcoForwardArrow.svg';
import EcoLeave from '../../assets/icons/EcoLeave.svg';
import EcoManualStation from '../../assets/icons/EcoManualStation.svg';
import EcoAutoStation from '../../assets/icons/EcoAutoStation.svg';
import { ScrollView } from 'react-native-gesture-handler';
import SvgButton from '../../../ecoUI/SvgButton';
  

const StationList = ({useUploadHelpers}) => {
    const {
        setUploadState,
        setUploadProjectID,
        setLeaving,
        setShowMainNav,
    } = useGlobalState();

    const {
        stationData,
        projectID,
        projects,
        userEmail,
        refreshGestureRef,
        getResponsiveHeight, 
        getResponsiveWidth,
        permissions
    } = useUniversalState();

    const {
        setSelectedStation,
        showUploadOptions, setShowUploadOptions,
        setCreatingStation,


        styles
    } = useUploadHelpers

    return (
        <View style={{ ...gridArea(844, 9, [0, 0, 844, 9]) }}>
            <View style={{ ...gridArea(844, 9, [0, 1, 844, 8]) }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: getResponsiveHeight(68) }}>
                <SvgButton onPress={() => setLeaving(true)} style={{ marginRight: getResponsiveWidth(19) }}>
                    <EcoLeave />
                </SvgButton>
                <Text style={styles.headerText}>Upload</Text>
            </View>
            <View style={styles.subHeaderContainer}>
                <Text style={{ ...styles.subHeaderText, paddingLeft: getResponsiveWidth(39) }}>
                Select a <Text style={{ fontFamily: 'Poppins-Bold', color: '#f1f1f1' }}>photo station</Text> to
                upload photos to.
                </Text>
            </View>
            <View style={{ marginBottom: getResponsiveHeight(28) }}>
                <View style={{ ...styles.line }}></View>
            </View>
            {permissions[`${projectID}_create`] && (
                <View style={{ marginBottom: getResponsiveHeight(28) }}>
                <TouchableOpacity
                hitSlop={{ top: 10, bottom: 10 }}
                onPress={() =>  {setShowUploadOptions(true); setShowMainNav(false)}}>
                    <Text style={{ color: '#93DDFF', fontFamily: 'Poppins-SemiBold', fontSize: getResponsiveHeight(15.5) }}>New Photo Station +</Text>
                </TouchableOpacity>
                </View>
            )}
            <View style={{ height: getResponsiveHeight(505) }}>
                <ScrollView>
                    <Pressable>
                    {stationData
                        .filter((i) => (!i.archived || i.archived === undefined) && i.oneOff !== true)
                        .map((station, idx) => {
                        return (
                            <TouchableOpacity
                            key={idx}
                            onPress={() => {
                                setSelectedStation(stationData.find((station) => station.stationID === station.stationID));
                                setUploadProjectID(station.stationID);
                                setUploadState('auto');
                                setShowMainNav(false);
                            }}
                            >
                                <View
                                    style={{
                                    flexDirection: 'row',
                                    alignItems: 'center',
                                    height: getResponsiveHeight(51),
                                    backgroundColor: 'rgba(90,90,90,0.4)',
                                    borderRadius: 9,
                                    marginBottom: getResponsiveHeight(16),
                                    }}
                                >
                                    <View
                                        style={{
                                            marginLeft: getResponsiveWidth(16),
                                        }}
                                    >
                                        {station.manual === true ? <EcoManualStation /> : <EcoAutoStation />}
                                    </View>
                                    <Text
                                        numberOfLines={1}
                                        style={{
                                            fontFamily: 'Poppins-SemiBold',
                                            color: '#F1F1F1',
                                            fontSize: getResponsiveHeight(15),
                                            width: getResponsiveWidth(282),
                                            marginLeft: getResponsiveWidth(19),
                                        }}
                                    >
                                        {station.stationName}
                                    </Text>
                                    <View style={{ marginRight: getResponsiveWidth(18) }}>
                                        <EcoForwardArrow />
                                    </View>
                                </View>
                            </TouchableOpacity>
                        );
                    })}
                    </Pressable>
                    <View style={{ height: getResponsiveHeight(80) }} />
                </ScrollView>
            </View>
            </View>
        </View>
    )
}

export default StationList;