import { Text, TextInput, Touchable, TouchableOpacity, View } from "react-native"
import HighlightableText from "../../create/Canvas/tools/HighlightableText"
import { useUniversalState } from "../../../Context"
import EcoDraw from '../../assets/icons/EcoDraw.svg'
import { Path, Svg } from "react-native-svg"

const Signature = ({element, handler}) => {
  const {
    deviceHeight,
    deviceWidth,
    getResponsiveWidth,
    getResponsiveHeight,
  } = useUniversalState()
  return (
    <TouchableOpacity
      onPress={() => handler(element.elementID)}
      style={{
        width: element.required ? "97%" : "100%",
        height: getResponsiveHeight(100),
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#FFFFFF",
        borderColor: '#c8c8c8',
        borderWidth: 0.25,
      }}
    >
      {!element.paths?.length &&
        <>
          <EcoDraw />
          <Text
            style={{
              color: "#A5A5A5",
              fontSize: getResponsiveHeight(13),
              fontFamily: "Poppins-SemiBold",
            }}
          >
            Tap to Draw
          </Text>
        </>
      }
      {element.paths?.length > 0 &&
        <Svg height={getResponsiveHeight(100)} width={getResponsiveWidth(358)}>
          {
            element.paths.map((item, index) => (
              <Path
                key={`path-${index}`}
                d={item.path}
                stroke={item.color}
                fill={'transparent'}
                strokeWidth={item.width}
                strokeLinejoin={'round'}
                strokeLinecap={'round'}
              />
            ))
          }
        </Svg>
      }
    </TouchableOpacity>
  )
}

export default Signature