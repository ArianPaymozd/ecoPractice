import {
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import React from 'react';
import { useGlobalState } from '../../Context';
import { useUniversalState } from '../../../Context';
import { gridArea } from '../../../layoutHelpers';
  

const Changing = ({useUploadHelpers}) => {
    const {
        setUploadState,
        setUploadProjectID,
    } = useGlobalState();

    const {
        deviceWidth,
        getResponsiveHeight, 
        getResponsiveWidth, 
    } = useUniversalState();

    const {
        setChanging,
        nextUploadState, setNextUploadState,
        

        clearPhotos,
    } = useUploadHelpers

    return (
        <View
            style={{ ...gridArea(844, 9, [0, 0, 844, 9]), backgroundColor: 'rgba(0,0,0,0.83)', zIndex: 99999999 }}
        >
            <View style={{ ...gridArea(844, 9, [0, 1, 844, 8]), justifyContent: 'center' }}>
            <View
                style={{
                zIndex: 100,
                borderRadius: 7,
                backgroundColor: '#1e1e1e',
                paddingHorizontal: getResponsiveWidth(16),
                paddingVertical: getResponsiveHeight(24),
                justifyContent: 'center',
                }}
            >
                <Text style={{ fontSize: getResponsiveHeight(16), fontFamily: 'Poppins-SemiBold', color: '#f1f1f1' }}>Leave</Text>
                <Text style={{ fontSize: getResponsiveHeight(13), fontFamily: 'Poppins-Regular', color: '#ededed', marginTop: getResponsiveHeight(16) }}>
                Are you sure you want to leave? This action is irreversible and will clear all of your
                currently uploaded photos and restart your progress.
                </Text>
                <View
                style={{
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginTop: getResponsiveHeight(52),
                    flexDirection: 'row',
                }}
                >
                <TouchableOpacity
                    onPress={() => {
                    setChanging(false);
                    setNextUploadState('');
                    }}
                    style={{
                    width: getResponsiveWidth(155),
                    borderColor: '#5d5d5d',
                    borderWidth: 1.5,
                    justifyContent: 'center',
                    alignItems: 'center',
                    borderRadius: 999999,
                    paddingVertical: getResponsiveHeight(13),
                    }}
                >
                    <Text style={{ fontSize: getResponsiveHeight(14), fontFamily: 'Poppins-Bold', color: '#f1f1f1' }}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    onPress={() => {
                    clearPhotos();
                    nextUploadState === 'projects' ? setUploadProjectID('') : setUploadState(nextUploadState);
                    setChanging(false);
                    }}
                    style={{
                    width: getResponsiveWidth(155),
                    backgroundColor: '#cf6679',
                    justifyContent: 'center',
                    alignItems: 'center',
                    borderRadius: 999999,
                    paddingVertical: getResponsiveHeight(13),
                    }}
                >
                    <Text style={{ fontSize: getResponsiveHeight(14), fontFamily: 'Poppins-Bold', color: '#f1f1f1' }}>Leave</Text>
                </TouchableOpacity>
                </View>
            </View>
            </View>
        </View>
    )
}

export default Changing;