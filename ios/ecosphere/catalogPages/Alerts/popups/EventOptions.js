import { KeyboardAvoidingView, Platform, Pressable, Text, TouchableOpacity, View, TextInput } from 'react-native';
import { useUniversalState } from '../../../../Context';
import { useGlobalState } from '../../../Context';
import { useDispatch } from 'react-redux';
import SlideUp from '../../../../universalComponents/SlideUp';
import EcoEdit from '../../../assets/icons/EcoEdit.svg';
import EcoPalette from '../../../assets/icons/EcoPalette.svg';
import EcoRemind from '../../../assets/icons/EcoRemind.svg';
import EcoTrashRed from '../../../assets/icons/EcoTrashRed.svg';
import { get } from 'react-native/Libraries/TurboModule/TurboModuleRegistry';
import { replaceProjectID, replaceDocID, replaceDocUserState, replaceDocsSurveyVersion } from '../../../../slices/globalDataSlice';
import { replaceAppState } from '../../../../slices/globalValuesSlice';
import { replaceSelectedEvent, replaceSelectedDoc, replaceSelectedSurvey } from '../../../slices/projectRenderSlice';


const EventOptions = ({useAlertHelpers}) => {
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
		showEventOptions, setShowEventOptions,
		showDeleteEvent, setShowDeleteEvent,
    showEditEvent, setShowEditEvent,
    selectedEvent,



    handleLoadForm,




  } = useAlertHelpers

    const dispatch = useDispatch();

  return (
    <SlideUp
      toggler={() => {
        setShowEventOptions(false);
				dispatch(replaceSelectedEvent(null));
      }}
      padding={true}
      zIndex={25}
    >
      {/* {console.log('selectedEvent', selectedEvent)} */}
      <TouchableOpacity
        onPress={() => {
          handleLoadForm(selectedEvent);
          setShowEditEvent(true);
        }}
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          marginBottom: getResponsiveHeight(28),
          marginTop: getResponsiveHeight(20),
        }}
      >
        <EcoEdit 
          width={getResponsiveWidth(16)}
          height={getResponsiveHeight(16)}
        />
        <Text style={{
          color: '#f1f1f1',
          fontSize: getResponsiveHeight(14),
          fontFamily: 'Poppins-Regular',
          marginLeft: getResponsiveWidth(12),
        }}>
          Edit event detail
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress ={() => {
          setShowDeleteEvent(true);
        }}
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          marginBottom: getResponsiveHeight(40),
        }}
      >
        <EcoTrashRed 
          width={getResponsiveWidth(17)}
          height={getResponsiveHeight(17)}
        />
        <Text style={{
          color: '#f1f1f1',
          fontSize: getResponsiveHeight(14),
          fontFamily: 'Poppins-Regular',
          marginLeft: getResponsiveWidth(12),
        }}>
          Delete event
        </Text>
      </TouchableOpacity>

        </SlideUp>
  );
};

export default EventOptions;
