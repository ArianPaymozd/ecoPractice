import {
    Text,
    TextInput,
    TouchableOpacity,
    View,
    KeyboardAvoidingView,
    Platform,
    Pressable,
    Keyboard,
} from 'react-native';
import React from 'react';
import { useUniversalState } from '../../../Context';
import { gridArea } from '../../../layoutHelpers';

import EcoBackArrow from '../../assets/icons/EcoBackArrow.svg';
import SlideUp from '../../../universalComponents/SlideUp';
import SvgButton from '../../../ecoUI/SvgButton';
import EcoButton from '../../../ecoUI/EcoButton';


const CreatingStation = ({useUploadHelpers}) => {

    const {
        deviceWidth,
        getResponsiveHeight,
        getResponsiveWidth,
    } = useUniversalState();

    const {
        setCreatingStation,
        newStationName, setNewStationName,
        setShowUploadOptions,
        

        handleCreateStation,


        styles
    } = useUploadHelpers

    return (
        
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={{ ...gridArea(844, 9, [0, 0, 844, 9]), zIndex: 101 }}
        >
            <Pressable onPress={() => {Keyboard.isVisible() && Keyboard.dismiss()}}>
                <SlideUp toggler={setCreatingStation} padding={true}>
                <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: getResponsiveHeight(28) }}>
                    <SvgButton onPress={() => {setShowUploadOptions(true); setCreatingStation(false)}}>
                    <EcoBackArrow />
                    </SvgButton>
                    <View style={{ marginLeft: getResponsiveWidth(20) }}>
                    <Text style={{ ...styles.header }}>New Photo Station</Text>
                    </View>
                </View>
                <View style={{}}>
                    <View style={{ marginTop: getResponsiveHeight(36) }}>
                    {/* <span className='col-item-aaName'>AA1</span> */}
                    <Text style={{ ...styles.directionText, marginBottom: getResponsiveHeight(12) }}>Photo Station Name *</Text>
                    <TextInput
                        placeholder={`Photo Station Name`}
                        multiline={true}
                        value={newStationName}
                        onChangeText={setNewStationName}
                        style={{ ...styles.inputBox, ...styles.inputText }}
                        placeholderTextColor={styles.placeholderInputText.color}
                        placeholderStyle={styles.placeholderInputText.fontFamily}
                    />
                    </View>
                    <View
                    style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: getResponsiveHeight(52), marginBottom: getResponsiveHeight(48) }}
                    >
                    <EcoButton 
											subtext={'Cancel'}
											color={'#3F3F3F'}
											width={getResponsiveWidth(171)}
											onPress={() => {
                        setCreatingStation(false);
                        setNewStationName('');
                      }}
										/>
										<EcoButton
											subtext='Create'
											onPress={() => {
                        handleCreateStation();
                      }}
                      disabled={!newStationName.length}
											color= {newStationName.length ? '#76B1CC' : '#3F3F3F'}
											width={getResponsiveWidth(171)}
											textColor={newStationName.length ? '#f1f1f1' : '#727272'}
										/>
                    </View>
                </View>
                </SlideUp>
            </Pressable>
        </KeyboardAvoidingView>
    )
}

export default CreatingStation;