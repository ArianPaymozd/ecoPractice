import { Text, TextInput, TouchableOpacity, View } from "react-native"
import { useUniversalState } from "../../../../Context"

const FindAndReplace = ({useModalHelpers}) => {
  const {
    deviceWidth,
    deviceHeight,
    getResponsiveWidth,
    getResponsiveHeight,
  } = useUniversalState()

  const {
    setShowFindAndReplace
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
      <TouchableOpacity
        onPress={() => {setShowFindAndReplace(false)}}
      >
        <Text
          style={{
            color: 'white',
            fontSize: getResponsiveWidth(30),
          }}
        >
          BACK
        </Text>
      </TouchableOpacity>
      <TextInput
        placeholder={"Find"}
      />
      <TextInput
        placeholder={"Replace with"}
      />
    </View>
  )
}

export default FindAndReplace