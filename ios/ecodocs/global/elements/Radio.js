import { Text, TextInput, TouchableOpacity, View } from "react-native"
import HighlightableText from "../../create/Canvas/tools/HighlightableText"
import { useUniversalState } from "../../../Context"
import EcoCheck from "../../assets/icons/EcoCheck.svg"
import { useEffect } from "react"

const Radio = ({element, handler}) => {
  const {
    deviceHeight,
    deviceWidth,
    getResponsiveWidth,
    getResponsiveHeight,
    docUserState,
  } = useUniversalState()


  return (
    <View
      style={{
        width: element.required ? "97%" : "100%",
        backgroundColor: "#f1f1f1",
        flexDirection: "row",
      }}
    >
      {/* {element.required &&
        <Text style={{
          fontSize: getResponsiveHeight(19),
          color: "#B00020",
          fontFamily: "Poppins-SemiBold",
          marginRight: getResponsiveWidth(0),
          marginTop: getResponsiveHeight(6),
        }}>
          *
        </Text>
      } */}
      <View style={{
        flexDirection: 'column'
      }}>
      {
        Object.keys(element).filter(key => key.startsWith("radio_") && key.endsWith("_label")).map((key, i) => {
          const idx = key.split("_")[1]
          const value = element[`radio_${idx}_value`]

          return (
            <View style={{
              flexDirection: "row",
              alignItems: "center",
              marginBottom: getResponsiveHeight(16),
              borderColor: "#6DC93C",
              borderWidth: element.toggler == idx && element.addHeight > 5 && docUserState !== "consumer" ? 1.5 : 0,
            }}>
              {!value ?
                <TouchableOpacity 
                  onPress={() => handler(element.elementID, idx)}
                  style={{
                    height: getResponsiveHeight(26),
                    width: getResponsiveHeight(26),
                    borderWidth: 1.75,
                    borderColor: "#c6c6c6",
                    borderRadius: 9999,
                    marginRight: getResponsiveWidth(12),
                    justifyContent: "center",
                    alignItems: "center",
                }}/> :
                <TouchableOpacity 
                  onPress={() => handler(element.elementID, idx)}
                  style={{
                    height: getResponsiveHeight(26),
                    width: getResponsiveHeight(26),
                    borderWidth: 1.75,
                    borderColor: "#76B1CC",
                    borderRadius: 9999,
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
      {/* <View 
        style={{
          position: "absolute", 
          height: element.addHeight, 
          bottom: element.addHeight ? -element.addHeight : 0,
          width: "100.5%",
          left: -1,
          borderWidth: 1,
          borderTopWidth: 0,
          borderColor: "#c6c6c6",
        }}
        /> */}
      </View>
    </View>
  )
}

export default Radio