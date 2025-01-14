import { Text, TouchableOpacity, View, StyleSheet } from "react-native"
import { useGlobalState } from "../Context"
import { useUniversalState } from "../../Context"
import { useDispatch } from "react-redux"
import { replaceAppState } from "../../slices/globalValuesSlice"

const Leaving = () => {
  const {
    deviceWidth,
    deviceHeight,
    getResponsiveWidth,
    getResponsiveHeight,
  } = useUniversalState()
    
  const {
    setShowLeaving,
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
  <View
    style={{
      backgroundColor: '#1e1e1e',
      width: getResponsiveWidth(358),
      paddingHorizontal: getResponsiveWidth(16),
      paddingVertical: getResponsiveHeight(24),
      borderRadius: 7, 
    }}>
      <Text style={{
        ...styles.headerText,
        fontSize: getResponsiveHeight(16),
        marginBottom: getResponsiveHeight(16),
      }}>
        Leave EcoDocs
      </Text>

      <Text style={{
        ...styles.subText,
        fontSize: getResponsiveHeight(13),
        marginBottom: getResponsiveHeight(52),
      }}>Are you sure you want to leave 
        <Text style={{fontFamily: 'Poppins-SemiBold'}}> EcoDocs? </Text> 
        You will return to 
        <Text style={{fontFamily: 'Poppins-SemiBold'}}> EcoSphere.</Text>
      </Text>

      <View style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
      }}>
        <TouchableOpacity 
          onPress={() => setShowLeaving(false)}
          style={{
            ...styles.cancelButton, 
            width: getResponsiveWidth(155),
            paddingVertical: getResponsiveHeight(10),
          }}>
          <Text style={{
            ...styles.buttonText,
            fontSize: getResponsiveHeight(13),
          }}>
            Cancel
          </Text>
        </TouchableOpacity>
        <TouchableOpacity 
          onPress={() => dispatch(replaceAppState(0))}
          style={{
            ...styles.fillButton,
            width: getResponsiveWidth(155),
            paddingVertical: getResponsiveHeight(10),
          }}>
          <Text style={{
            ...styles.buttonText,
            fontSize: getResponsiveHeight(13),
          }}>
            Leave
          </Text>                                                                        
        </TouchableOpacity>                                                           
      </View>                     
                                                                                                                                                                                                                                                                                                            
    </View>
  </View>
  )
}

const styles = StyleSheet.create({
  headerText: {
    fontFamily: 'Poppins-SemiBold',
    color: '#f1f1f1',
  },
  
  subText: {
    fontFamily: 'Poppins-Regular',
    color: '#ededed',
  },

  buttonText: {
    fontFamily: 'Poppins-Bold',
    color: '#f1f1f1',
  },

  cancelButton: {
    borderRadius: 9999,
    borderWidth: 1.5, 
    borderColor: '#5d5d5d',
    justifyContent: 'center',
    alignItems: 'center',
  },

  fillButton: {
    borderRadius: 9999,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#CF6679',
  },

})

export default Leaving;