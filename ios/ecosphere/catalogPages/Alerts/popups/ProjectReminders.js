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
import Project from '../../../components/Project';


const ProjectReminders = ({useAlertHelpers}) => {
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
    showProjectReminders, setShowProjectReminders,



  } = useAlertHelpers

    const dispatch = useDispatch();

  return (
		<SlideUp
      toggler={() => {
      }}
      padding={true}
      zIndex={15}
    >
			<View>
      <TouchableOpacity
        onPress={() => {
					setShowProjectReminders(false);
				}}
      >
        <Text>
					Close
				</Text>
      </TouchableOpacity>
			
			<Text style={{
          color: '#f1f1f1',
          fontSize: getResponsiveHeight(14),
          fontFamily: 'Poppins-Regular',
          marginLeft: getResponsiveWidth(10),
        }}>
          Project Reminders (automated)
        </Text>
			</View>

		</SlideUp>
  );
};

export default ProjectReminders;
