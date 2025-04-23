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
import { replaceSelectedDoc, replaceSelectedSurvey } from '../../../slices/projectRenderSlice';


const SurveyOptions = ({useAlertHelpers}) => {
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



  } = useAlertHelpers

    const dispatch = useDispatch();

  return (
		<SlideUp
      toggler={() => {
        setShowSurveySlideUp(false);
        dispatch(replaceSelectedDoc(null));
        dispatch(replaceSelectedSurvey(null));
      }}
      padding={true}
      zIndex={15}
    >
      <TouchableOpacity
        onPress={() => {
          setShowSurveySlideUp(false);
          dispatch(replaceProjectID(selectedSurvey.projectID));
          dispatch(replaceDocID(selectedDoc.formID));
          dispatch(replaceDocUserState("consumer"));
          dispatch(replaceAppState(2));
          dispatch(replaceDocsSurveyVersion(selectedSurvey.surveyID));
        }}
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          marginBottom: getResponsiveHeight(40),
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
          marginLeft: getResponsiveWidth(10),
        }}>
          Go to survey
        </Text>
      </TouchableOpacity>

      {/* <TouchableOpacity>
        <EcoRemind />
        <Text style={{
          color: '#f1f1f1',
          fontSize: getResponsiveHeight(13),
          fontFamily: 'Poppins-Regular',
          marginLeft: getResponsiveWidth(16),
        }}>
          Change Reminder Time
        </Text>
      </TouchableOpacity>

      <TouchableOpacity>
        <EcoPalette />
        <Text style={{
          color: '#f1f1f1',
          fontSize: getResponsiveHeight(13),
          fontFamily: 'Poppins-Regular',
          marginLeft: getResponsiveWidth(16),
        }}>
          Change Color
        </Text>
      </TouchableOpacity> */}

      {/* <TouchableOpacity
        onPress ={() => {
          setShowDeleteReminder(true);
        }}
      >
        <EcoTrashRed />
        <Text style={{
          color: '#f1f1f1',
          fontSize: getResponsiveHeight(13),
          fontFamily: 'Poppins-Regular',
          marginLeft: getResponsiveWidth(16),
        }}>
          Remove Reminder
        </Text>
      </TouchableOpacity> */}

		</SlideUp>
  );
};

export default SurveyOptions;
