import { Image, Pressable, Text, Touchable, TouchableOpacity, View } from "react-native"
import { useUniversalState } from "../../../../Context"

import EcoBackArrow from '../../../../assets/EcoBackArrow.svg';
import EcoEdit from '../../../assets/icons/EcoEdit.svg';
import EcoCheck from '../../../assets/icons/EcoCheck.svg';
import { useGlobalState } from "../../../Context";
import Animated, { FadeIn, FadeOut, SlideInDown, SlideOutDown } from "react-native-reanimated";
import CalendarPicker from "react-native-calendar-picker";
import SlideUp from "../../../../universalComponents/SlideUp";
import SvgButton from "../../../../ecoUI/SvgButton";
import EcoButton from "../../../../ecoUI/EcoButton";
import Popup from "../../../../ecoUI/Popup";
import Reassign from "../popups/Reassign";
import Picker from "../../../../universalComponents/Picker";

const NewAssign = ({useModalHelpers}) => {
  const {
    deviceWidth,
    deviceHeight,
    getResponsiveWidth,
    getResponsiveHeight,
    roles,
    surveys,
    timeConverter,
    isTablet,
    getResponsiveTabletHeight, 
    getResponsiveTabletWidth,
  } = useUniversalState()

  const {
    docInfo,
    setShowModal,
   } = useGlobalState()

  
  const {
    modalDoc,
    setShowAssignDocument,
    assignmentStatus, setAssignmentStatus,  
    showDatePicker, setShowDatePicker,
    assignDueDate, setAssignDueDate,
    showReassign, setShowReassign,
    replaceSurveyID, setReplaceSurveyID,
    replaceRole, setReplaceRole,



    handleCreateSurvey,
    handleSetSurveyDate,


    styles,
  } = useModalHelpers

  return (
		<View style={{
			height: deviceHeight,
			width: deviceWidth,
			position: 'absolute',
			top: 0,
			left: 0,
			backgroundColor: '#1E1E1E',
			zIndex: 30,
			paddingHorizontal: getResponsiveWidth(16),
		}}>
			<View style={{
				flexDirection: 'row',
				justifyContent: 'space-between',
				alignItems: 'center',
				marginTop: getResponsiveHeight(52),
			}}>
				<Text style={{
					fontSize: getResponsiveHeight(15),
					fontFamily: 'Poppins-Medium',
					color: '#f1f1f1',
				}}>
					Assign
				</Text>

				<TouchableOpacity 
					style={{
						flexDirection: 'row',
						justifyContent: 'space-between',
						alignItems: 'center',
					}}
				>
					<Text style={{
						fontSize: getResponsiveHeight(13),
						fontFamily: 'Poppins-Regular',
						color: '#f1f1f1',
						marginRight: getResponsiveWidth(8),
					}}>
						Ver:{' '}{timeConverter(modalDoc.lastModified).date}{' '}{timeConverter(modalDoc.lastModified).time}
						{/* current by default but update to picker val (so use conditional) */}
					</Text>
					
					<EcoBackArrow 
						width={getResponsiveWidth(8)}
						height={getResponsiveHeight(10)}
						transform={[{rotate: '270deg'}]}
					/>
				</TouchableOpacity>

			</View>

		</View>
	)
}

export default NewAssign