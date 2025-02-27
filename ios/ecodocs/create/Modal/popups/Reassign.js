import { useDispatch } from "react-redux";
import { View } from "react-native";
import Popup from "../../../../ecoUI/Popup";
import EcoButton from "../../../../ecoUI/EcoButton";
import { useGlobalState } from "../../../Context";
import { useUniversalState } from "../../../../Context";


const Reassign = ({useModalHelpers}) => {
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
    replaceSurveyID,
    replaceRole,
    handleCreateSurvey,
    handleReplaceSurvey
  } = useModalHelpers
  
  return (
<View
  style={{
    height: deviceHeight,
    width: deviceWidth,
    position: 'absolute',
    top: 0,
    left: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.83)',
    paddingHorizontal: getResponsiveWidth(16),
  }}
>
  <Popup
    title='Already Assigned'
    subtext='You already assigned this user a survey of a different version. Would you like to reassign them?'
  >
    <View style={{
      flexDirection: 'row',
      justifyContent: 'space-between',
    }}>
      <EcoButton 
        subtext={'Replace'}
        borderColor='#707070'
        border={true}
        onPress={() => handleReplaceSurvey(replaceSurveyID)}
      />
      <EcoButton 
        subtext={'Reassign'}
        color={'#76b1cc'}
        onPress={ () => {handleCreateSurvey(replaceRole)}}
      />
    </View>
  </Popup>
  </View>
  )
}

export default Reassign;