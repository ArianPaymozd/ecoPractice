import {
    Text,
    TextInput,
    TouchableOpacity,
    View,
    KeyboardAvoidingView,
    Platform,
} from 'react-native';
import React from 'react';
import { useUniversalState } from '../../../Context';
import { gridArea } from '../../../layoutHelpers';

import EcoBackArrow from '../../assets/icons/EcoBackArrow.svg';
import SlideUp from '../../../universalComponents/SlideUp';
  

const CreatingStation = ({useUploadHelpers}) => {

    const {
        deviceWidth,
    } = useUniversalState();

    const {
        setCreatingStation,
        newStationName, setNewStationName,
        

        handleCreateStation,


        styles
    } = useUploadHelpers

    return (
        
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={{ ...gridArea(844, 9, [0, 0, 844, 9]), zIndex: 101 }}
        >
            <SlideUp toggler={setCreatingStation} padding={true}>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 28 }}>
                <TouchableOpacity onPress={() => setCreatingStation(false)}>
                <EcoBackArrow />
                </TouchableOpacity>
                <View style={{ marginLeft: 20 }}>
                <Text style={{ ...styles.header }}>New Photo Station</Text>
                </View>
            </View>
            <View style={{}}>
                <View style={{ marginTop: 36 }}>
                {/* <span className='col-item-aaName'>AA1</span> */}
                <Text style={{ ...styles.directionText, marginBottom: 12 }}>Photo Station Name*</Text>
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
                style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 52, marginBottom: 48 }}
                >
                <TouchableOpacity
                    style={{ ...styles.backButton, width: deviceWidth / 2 - 24 }}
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
                    width: deviceWidth / 2 - 24,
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
        </KeyboardAvoidingView>
    )
}

export default CreatingStation;