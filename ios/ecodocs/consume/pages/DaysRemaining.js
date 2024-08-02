import { Text, TouchableOpacity, View } from "react-native"

const DaysRemaining = ({useConsumeHelpers}) => {
  const {
    showDaysRemaining, setShowDaysRemaining,
    showConsumeForm, setShowConsumeForm
  } = useConsumeHelpers

  return (
    <View
      style={{
        height: deviceHeight,
        width: deviceWidth,
        position: "absolute",
        top: 0,
        left: 0,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#1E1E1E",
      }}
    >
      <TouchableOpacity
        onPress={() => {
          setShowDaysRemaining(false)
          setShowConsumeForm(true)
        }}
      >
        <Text
          style={{
            fontSize: 24,
            fontWeight: 'Poppins-Bold',
            color: 'white',
          }}
        >
          3 DAYS REMAINING
        </Text>
      </TouchableOpacity>
    </View>
  )
}

export default DaysRemaining