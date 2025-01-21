import { Text, View } from "react-native"
import HighlightableText from "../../create/Canvas/tools/HighlightableText"

const TextComponent = ({element}) => {
  return (
    <View
      style={{
        width: "100%",
        backgroundColor: "#f1f1f1",
      }}
    >
      <HighlightableText
        input={false}
        style={{
          fontFamily: element.font,
          fontSize: element.fontSize,
          color: element.color,
          width: "100%",
          fontWeight: element.bold ? "bold" : "normal",
          fontStyle: element.italic ? "italic" : "normal",
          textDecorationLine: element.underline ? "underline" : "none",
        }}
        setSelectedText={() => {}}
        handler={(value) => handleEditElement( "text", value, element.elementID)}
        text={element.text ? element.text : ``}
        highlighted={element.highlighted}
        canvas={false}
      />
    </View>
  )
}

export default TextComponent