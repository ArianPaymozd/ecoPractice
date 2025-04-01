import { useDispatch } from "react-redux";
import { View } from "react-native";
import Popup from "../../../../ecoUI/Popup";
import EcoButton from "../../../../ecoUI/EcoButton";
import { useGlobalState } from "../../../Context";
import { useUniversalState } from "../../../../Context";
import { closeReassign } from "../../../slices/docsDataSlice";


const NewReassign = ({useModalHelpers}) => {
  const {
    deviceWidth,
    deviceHeight,
    getResponsiveWidth,
    getResponsiveHeight,
    isTablet,
  } = useUniversalState()
    
  const {
    setShowLeaving,
  } = useGlobalState();

  const {
		replaceSurveyID, setReplaceSurveyID,
    replaceRole, setReplaceRole,
    handleCreateSurvey,
    handleReplaceSurvey,
		handleAssignList,
  } = useModalHelpers

	const dispatch = useDispatch()
  
  return (
		<Popup
			title='Reassign Survey'
			subtext='This survey has already been assigned the past. Would you like to reassign it?'
		>
			<View style={{
				flexDirection: 'row',
				justifyContent: 'space-between',
			}}>
				<EcoButton 
					subtext={'Cancel'}
					borderColor='#707070'
					border={true}
					onPress={() => dispatch(closeReassign())}
				/>
				<EcoButton 
					subtext={'Confirm'}
					color={'#76b1cc'}
					onPress={ () => {handleAssignList(replaceRole); dispatch(closeReassign())}}
				/>
			</View>
		</Popup>
  )
}

export default NewReassign;