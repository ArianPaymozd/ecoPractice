import { Text, TextInput, View } from "react-native"
import HighlightableText from "../../create/Canvas/tools/HighlightableText"
import { useUniversalState } from "../../../Context"

const SingleLineInput = ({element, handler}) => {
  const {
    deviceHeight,
    deviceWidth,
    getResponsiveWidth,
    getResponsiveHeight,
  } = useUniversalState()
  return (
    <View
      style={{
        width: element.required ? "97%" : "100%",
        backgroundColor: "#f1f1f1",
        flexDirection: "row",
      }}
    >
      <TextInput
        multiline={false}
        value={element.answer}
        onChangeText={(value) => handler(value, element.elementID)}
        placeholder="Enter Response Here"
        style={{
          width: "100%",
          borderBottomWidth: 1,
          borderColor: "rgba(200, 200, 200, 0.8)",
          paddingVertical: getResponsiveHeight(12),
        }}
        keyboardAppearance="dark"
      />
    </View>
  )
}

export default SingleLineInput