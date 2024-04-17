import {
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import React from 'react';
import { useUniversalState } from '../../../Context';
import { gridArea } from '../../../layoutHelpers';
  

const Clearing = ({useUploadHelpers}) => {
    const {
        deviceWidth,
    } = useUniversalState();

    const {
        setClearing,
        

        clearPhotos,
    } = useUploadHelpers

    return (
        <View style={{ ...gridArea(844, 9, [0, 0, 844, 9]), backgroundColor: 'rgba(0,0,0,0.83)' }}>
            <View style={{ ...gridArea(844, 9, [0, 1, 844, 8]), justifyContent: 'center' }}>
            <View
                style={{
                zIndex: 100,
                borderRadius: 7,
                backgroundColor: '#1e1e1e',
                paddingHorizontal: 16,
                paddingVertical: 24,
                justifyContent: 'center',
                }}
            >
                <Text style={{ fontSize: 16, fontFamily: 'Poppins-SemiBold', color: '#f1f1f1' }}>Clear All</Text>
                <Text style={{ fontSize: 13, fontFamily: 'Poppins-Regular', color: '#ededed', marginTop: 16 }}>
                Are you sure you want to clear all your photos? This action is irreversible and will permanently
                clear all of your currently uploaded photos.
                </Text>
                <View
                style={{
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginTop: 52,
                    flexDirection: 'row',
                }}
                >
                <TouchableOpacity
                    onPress={() => {
                    setClearing(false);
                    }}
                    style={{
                    width: deviceWidth / 2 - 40,
                    borderColor: '#5d5d5d',
                    borderWidth: 1.5,
                    justifyContent: 'center',
                    alignItems: 'center',
                    borderRadius: 999999,
                    paddingVertical: 13,
                    }}
                >
                    <Text style={{ fontSize: 14, fontFamily: 'Poppins-Bold', color: '#f1f1f1' }}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    onPress={() => {
                    clearPhotos();
                    setClearing(false);
                    }}
                    style={{
                    width: deviceWidth / 2 - 40,
                    backgroundColor: '#cf6679',
                    justifyContent: 'center',
                    alignItems: 'center',
                    borderRadius: 999999,
                    paddingVertical: 13,
                    }}
                >
                    <Text style={{ fontSize: 14, fontFamily: 'Poppins-Bold', color: '#f1f1f1' }}>Clear All</Text>
                </TouchableOpacity>
                </View>
            </View>
            </View>
        </View>
    )
}

export default Clearing;