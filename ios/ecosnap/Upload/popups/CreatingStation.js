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
                    <TouchableOpacity
                        style={{ ...styles.backButton, width: getResponsiveWidth(171) }}
                        onPress={() => {
                        setCreatingStation(false);
                        setNewStationName('');
                        }}
                    >
                        <Text style={{ ...styles.buttonText }}>Cancel</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        onPress={() => {
                        handleCreateStation();
                        }}
                        disabled={!newStationName.length}
                        style={{
                        ...styles.createButton,
                        width: getResponsiveWidth(171),
                        backgroundColor: !newStationName.length ? '#3f3f3f' : '#76b1cc',
                        }}
                    >
                        <Text style={{ ...styles.buttonText, color: !newStationName.length ? '#727272' : '#F1F1F1' }}>
                        Create
                        </Text>
                    </TouchableOpacity>
                    </View>
                </View>
                </SlideUp>
            </Pressable>
        </KeyboardAvoidingView>
    )
}

export default CreatingStation;