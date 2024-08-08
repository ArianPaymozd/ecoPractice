import { Text, TouchableOpacity, View } from "react-native"
import { useUniversalState } from "../../../../Context"

import EcoBackArrow from '../../../../assets/EcoBackArrow.svg';

const Tags = ({useModalHelpers}) => {
  const {
    deviceWidth,
    deviceHeight,
    getResponsiveWidth,
    getResponsiveHeight,
  } = useUniversalState()

  const {
    setShowTags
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
        zIndex: 99999,
      }}
    >
      <View style={{flexDirection: 'row'}}>
        <TouchableOpacity
          onPress={() => setShowTags(false)}
        >
          <EcoBackArrow/>
        </TouchableOpacity>
        <Text
          style={{
            color: 'white',
            fontSize: getResponsiveWidth(50),
          }}
        >
          Tags
        </Text>
      </View>
    </View>
  )
}

export default Tags