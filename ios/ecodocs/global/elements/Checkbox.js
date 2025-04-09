import { Text, TextInput, TouchableOpacity, View } from "react-native"
import HighlightableText from "../../create/Canvas/tools/HighlightableText"
import { useUniversalState } from "../../../Context"
import EcoCheck from "../../assets/icons/EcoCheck.svg"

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
        width: element.required ? "97%" : "100%",
        backgroundColor: "#f1f1f1",
        flexDirection: "row",
      }}
    >
      <View style={{
        flexDirection: "column",
      }}>
        {
          Object.keys(element).filter(key => key.startsWith("check_") && key.endsWith("_label")).map((key, i) => {
            const idx = key.split("_")[1]
            const value = element[`check_${idx}_value`]

            return (
              <View style={{
                flexDirection: "row",
                alignItems: "center",
                marginBottom: getResponsiveHeight(16),
              }}>
                {!value ?
                  <TouchableOpacity 
                    onPress={() => handler(value, element.elementID, idx)}
                    style={{
                      height: getResponsiveHeight(26),
                      width: getResponsiveHeight(26),
                      borderWidth: 1.75,
                      borderColor: "#c6c6c6",
                      borderRadius: 4,
                      marginRight: getResponsiveWidth(12),
                      justifyContent: "center",
                      alignItems: "center",
                  }}/> :
                  <TouchableOpacity 
                    onPress={() => handler(value, element.elementID, idx)}
                    style={{
                      height: getResponsiveHeight(26),
                      width: getResponsiveHeight(26),
                      borderWidth: 1.75,
                      borderColor: "#76B1CC",
                      borderRadius: 4,
                      marginRight: getResponsiveWidth(12),
                      justifyContent: "center",
                      alignItems: "center",
                      backgroundColor: '#76B1CC'
                  }}>
                    <EcoCheck
                      width={getResponsiveHeight(15)}
                      height={getResponsiveHeight(15)}
                      stroke="#ffffff"
                      strokeWidth={1.5}
                    />
                  </TouchableOpacity>
                }
                <Text>
                  {element[key]}
                </Text>
              </View>
            )
          })
        }
      </View>
    </View>
  )
}

export default Checkbox