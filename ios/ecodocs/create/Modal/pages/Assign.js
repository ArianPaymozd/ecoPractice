import { Text, Touchable, TouchableOpacity, View } from "react-native"
import { useUniversalState } from "../../../../Context"

import EcoBackArrow from '../../../../assets/EcoBackArrow.svg';

const Assign = ({useModalHelpers}) => {
  const {
    deviceWidth,
    deviceHeight,
    getResponsiveWidth,
    getResponsiveHeight,
  } = useUniversalState()
  
  const {
    setShowAssignDocument,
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
        backgroundColor: '#1E1E1E',
        zIndex: 30,
      }}
    >
      <View style={{flexDirection: 'row'}}>
        <TouchableOpacity onPress={() => setShowAssignDocument(false)}>
          <EcoBackArrow />
        </TouchableOpacity>
        <Text style={{color: 'white'}}>
          Assign Document/Assignment Status
        </Text>
      </View>

      <TouchableOpacity style={{flexDirection: 'row'}}>
        <Text>Edit Due Date</Text>
      </TouchableOpacity>
    </View>
  )
}

export default Assign