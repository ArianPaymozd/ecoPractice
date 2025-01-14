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
import PopupInputVer from '../../../ecoUI/PopupInputVer';


const CreatingStation = ({useUploadHelpers}) => {

    const {
        deviceWidth,
        getResponsiveHeight,
        getResponsiveWidth,
        isTablet,
    } = useUniversalState();

    const {
        setCreatingStation,
        newStationName, setNewStationName,
        setShowUploadOptions,
        

        handleCreateStation,


        styles
    } = useUploadHelpers

    return ( 
				<PopupInputVer
					title='Create New Photo Station'
					subtext='Please enter the name of the new photo station below:'
					inputTitle='Photo Station Name'
					value={newStationName}
					onChangeText={setNewStationName}
					placeholder='Enter photo station name'
				>
					<View style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
          }}>
						<EcoButton 
							subtext={'Cancel'}
							color={'#3F3F3F'}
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
							textColor={newStationName.length ? '#f1f1f1' : '#727272'}
						/>
					</View>
				</PopupInputVer>
    )
}

export default CreatingStation;