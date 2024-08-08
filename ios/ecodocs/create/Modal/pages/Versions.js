import { Text, TouchableOpacity, View } from "react-native"
import { useUniversalState } from "../../../../Context"

import EcoBackArrow from '../../../../assets/EcoBackArrow.svg';

const Versions = ({useModalHelpers}) => {
  const {
    deviceWidth,
    deviceHeight,
    getResponsiveWidth,
    getResponsiveHeight,
  } = useUniversalState()

  const {
    setShowVersionControl,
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
      {/* <TouchableOpacity
        onPress={() => setShowConfirmTemplate(false)}
      >
        <Text
          style={{
            color: 'white',
            fontSize: getResponsiveWidth(30),
          }}
        >
          BACK
        </Text>
      </TouchableOpacity> */}
      <TouchableOpacity onPress={() => setShowVersionControl(false)}>
        <EcoBackArrow />
      </TouchableOpacity>
      <Text
        style={{
          color: 'white',
          fontSize: getResponsiveWidth(50),
        }}
      >
        Version Control
      </Text>
      <Text>Last Updated: {}</Text>
    </View>
  )
}

export default Versions