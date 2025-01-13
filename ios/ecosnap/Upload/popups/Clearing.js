import {
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import React from 'react';
import { useUniversalState } from '../../../Context';
import { gridArea } from '../../../layoutHelpers';
import EcoButton from '../../../ecoUI/EcoButton';
  

const Clearing = ({useUploadHelpers}) => {
    const {
        deviceWidth,
        getResponsiveHeight,
        getResponsiveWidth,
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
                paddingHorizontal: getResponsiveWidth(16),
                paddingVertical: getResponsiveHeight(24),
                justifyContent: 'center',
                }}
            >
                <Text style={{ fontSize: getResponsiveHeight(16), fontFamily: 'Poppins-SemiBold', color: '#f1f1f1' }}>Clear All</Text>
                <Text style={{ fontSize: getResponsiveHeight(13), fontFamily: 'Poppins-Regular', color: '#ededed', marginTop: getResponsiveHeight(16) }}>
                Are you sure you want to clear all your photos? This action is irreversible and will permanently
                clear all of your currently uploaded photos.
                </Text>
                <View
                style={{
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginTop: getResponsiveHeight(52),
                    flexDirection: 'row',
                }}
                >
                <EcoButton 
									subtext={'Cancel'}
									borderColor='#707070'
									border={true}
                  onPress={() => {
                    setClearing(false);
                  }}
								/>
                <EcoButton 
									subtext={'Clear All'}
									color={'#cf6679'}
                  onPress={() => {
                    clearPhotos();
                    setClearing(false);
                  }}
								/>
                </View>
            </View>
            </View>
        </View>
    )
}

export default Clearing;