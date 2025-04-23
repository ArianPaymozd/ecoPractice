import { KeyboardAvoidingView, Platform, Pressable, Text, TouchableOpacity, View, TextInput } from 'react-native';
import { useUniversalState } from '../../../../Context';
import { useGlobalState } from '../../../Context';
import { useDispatch } from 'react-redux';
import { get } from 'react-native/Libraries/TurboModule/TurboModuleRegistry';
import { replaceDocID, replaceDocUserState, replaceDocsSurveyVersion } from '../../../../slices/globalDataSlice';
import { replaceAppState } from '../../../../slices/globalValuesSlice';
import { replaceSelectedDoc, replaceSelectedSurvey } from '../../../slices/projectRenderSlice';
import Popup from '../../../../ecoUI/Popup';
import EcoButton from '../../../../ecoUI/EcoButton';


const DeleteReminder = ({useAlertHelpers}) => {
  const { 
    setShowMainNav, 
  } = useGlobalState();

  const {
    getResponsiveHeight,
    getResponsiveWidth,
		deviceHeight,
		deviceWidth,
		orgCode,
		timeConverter,
  } = useUniversalState();

  const {
    showSurveySlideUp, setShowSurveySlideUp,
    showDeleteReminder, setShowDeleteReminder,
    selectedSurvey,
    selectedDoc,



		handleRemoveSurveyReminder,


  } = useAlertHelpers

    const dispatch = useDispatch();

  return (
		<Popup
			title={'Remove Reminder'}
			subtext={'Are you sure you want to remove this reminder?'}
		>
      <View style={{flexDirection: 'row', justifyContent: 'space-between' }}>
        <EcoButton 
          subtext={'Cancel'}
          onPress={() => {
            setShowDeleteReminder(false);
          }}
          borderColor='#707070'
          border={true}
        />
        <EcoButton 
          subtext={'Log out'}
          color={'#cf6679'}
          onPress={() => handleRemoveSurveyReminder(selectedSurvey)}
        />
      </View>
		</Popup>
  );
};

export default DeleteReminder;
