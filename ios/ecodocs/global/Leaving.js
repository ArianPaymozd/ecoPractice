import { Text, TouchableOpacity, View, StyleSheet } from "react-native"
import { useGlobalState } from "../Context"
import { useUniversalState } from "../../Context"
import { useDispatch } from "react-redux"
import { replaceAppState } from "../../slices/globalValuesSlice"
import EcoButton from "../../ecoUI/EcoButton"
import Popup from "../../ecoUI/Popup"
import { replaceDocID, replaceDocUserState, replaceProjectID } from "../../slices/globalDataSlice"

const Leaving = () => {
  const {
    deviceWidth,
    deviceHeight,
    getResponsiveWidth,
    getResponsiveHeight,
    isTablet,
    projects,
    projectID
  } = useUniversalState()
    
  const {
    setShowLeaving,
    docInfo
  } = useGlobalState();

  const dispatch = useDispatch()
  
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
    title='Leave EcoDocs'
    subtext='Are you sure you want to leave EcoDocs? You will return to EcoSphere.'
  >
    <View style={{
      flexDirection: 'row',
      justifyContent: 'space-between',
    }}>
      <EcoButton 
        subtext={'Cancel'}
        borderColor='#707070'
        border={true}
        onPress={() => setShowLeaving(false)}
      />
      <EcoButton 
        subtext={'Leave'}
        color={'#cf6679'}
        onPress={() => {
          dispatch(replaceDocID("")); 
          if (projectID === projects.find(project => project.projectName === 'Unsorted').projectID) {
            dispatch(replaceProjectID(""))
          }
          dispatch(replaceDocUserState("")); 
          dispatch(replaceAppState(0)); 
        }}
      />
    </View>
  </Popup>
  </View>
  )
}

export default Leaving;