import { Text, TextInput, TouchableOpacity, View } from "react-native"
import HighlightableText from "../../create/Canvas/tools/HighlightableText"
import { useUniversalState } from "../../../Context"

const Checkbox = ({element, handler}) => {
  const {
    deviceHeight,
    deviceWidth,
    getResponsiveWidth,
    getResponsiveHeight,
  } = useUniversalState()
  return (
    <View
      style={{
        width: "100%",
        backgroundColor: "#f1f1f1",
      }}
    >
      {
        Object.keys(element).filter(key => key.startsWith("check_") && key.endsWith("_label")).map((key, i) => {
          const idx = key.split("_")[1]
          const value = element[`check_${idx}_value`]

          return (
            <View style={{
              flexDirection: "row",
              alignItems: "center",
            }}>
              <TouchableOpacity 
              onPress={() => handler(value, element.elementID)}
              style={{
                height: getResponsiveHeight(26),
                width: getResponsiveHeight(26),
                borderWidth: 1.75,
                borderColor: "#c6c6c6",
                borderRadius: 4,
                marginRight: getResponsiveWidth(12),
                justifyContent: "center",
                alignItems: "center",
              }}/>
              <Text>
                {element[key]}
              </Text>
            </View>
          )
        })
      }
    </View>
  )
}

export default Checkbox