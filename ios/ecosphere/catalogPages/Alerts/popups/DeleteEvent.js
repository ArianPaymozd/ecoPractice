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


const DeleteEvent = ({useAlertHelpers}) => {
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
		showDeleteEvent, setShowDeleteEvent,
    selectedEvent,



		handleRemoveSurveyReminder,
		handleDeleteEvent,


  } = useAlertHelpers

    const dispatch = useDispatch();

  return (
		<Popup
			title={'Delete Event'}
			subtext={'Are you sure you want to delete this event?'}
		>
      <View style={{flexDirection: 'row', justifyContent: 'space-between' }}>
        <EcoButton 
          subtext={'Cancel'}
          onPress={() => {
            setShowDeleteEvent(false);
          }}
          borderColor='#707070'
          border={true}
        />
        <EcoButton 
          subtext={'Delete'}
          color={'#cf6679'}
          onPress={() => handleDeleteEvent(selectedEvent)}
        />
      </View>
		</Popup>
  );
};

export default DeleteEvent;
