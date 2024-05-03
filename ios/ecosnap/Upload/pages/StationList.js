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
import { ScrollView } from 'react-native-gesture-handler';
  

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
    } = useUniversalState();

    const {
        setCreatingStation,


        styles
    } = useUploadHelpers

    return (
        <View style={{ ...gridArea(844, 9, [0, 0, 844, 9]) }}>
            <View style={{ ...gridArea(844, 9, [0, 1, 844, 8]) }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 68 }}>
                <TouchableOpacity onPress={() => setLeaving(true)} style={{ width: 39 }}>
                <EcoLeave />
                </TouchableOpacity>
                <Text style={styles.headerText}>Upload</Text>
            </View>
            <View style={styles.subHeaderContainer}>
                <Text style={{ ...styles.subHeaderText, paddingLeft: 39 }}>
                Select a <Text style={{ fontFamily: 'Poppins-Bold', color: '#f1f1f1' }}>photo station</Text> to
                upload photos to.
                </Text>
            </View>
            <View style={{ marginBottom: 28 }}>
                <View style={{ ...styles.line }}></View>
            </View>
            {projects.find((i) => i.projectID === projectID).users.find((user) => user.email === userEmail)
                .create && (
                <View style={{ marginBottom: 28 }}>
                <TouchableOpacity onPress={() => setCreatingStation(true)}>
                    <Text style={{ color: '#93DDFF', fontWeight: 'bold', fontSize: 15 }}>New Photo Station +</Text>
                </TouchableOpacity>
                </View>
            )}
            <View style={{ height: 505 }}>
                <ScrollView>
                    <Pressable>
                        {stationData
                            .filter((i) => !i.archived || i.archived === undefined)
                            .map((station, idx) => {
                            return (
                                <TouchableOpacity
                                key={idx}
                                onPress={() => {
                                    setUploadProjectID(station.stationID);
                                    setUploadState('auto');
                                    setShowMainNav(false);
                                }}
                                >
                                <View
                                    style={{
                                    flexDirection: 'row',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    height: 51,
                                    backgroundColor: 'rgba(90,90,90,0.4)',
                                    borderRadius: 9,
                                    marginBottom: 16,
                                    }}
                                >
                                    <Text
                                    numberOfLines={1}
                                    style={{
                                        fontFamily: 'Poppins-SemiBold',
                                        color: '#F1F1F1',
                                        fontSize: 15,
                                        marginLeft: 16,
                                        maxWidth: '80%',
                                    }}
                                    >
                                    {station.stationName}
                                    </Text>
                                    <View style={{ marginRight: 18 }}>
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