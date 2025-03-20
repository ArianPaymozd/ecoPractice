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
import { openAssignPopup, openVersionSelection, closeVersionSelection } from "../../../slices/docsDataSlice";
import { useDispatch } from "react-redux";
import EcoCameraModeAlbum from "../../../assets/icons/EcoCameraModeAlbum.svg";


const Assign = ({useModalHelpers}) => {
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
		selectedVersion,
		showVersionSelection,
		assignList,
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
		handleAssignList,


    styles,
  } = useModalHelpers

	const dispatch = useDispatch()

    return (
			<Popup>

			</Popup>
    )
  }
export default Assign;