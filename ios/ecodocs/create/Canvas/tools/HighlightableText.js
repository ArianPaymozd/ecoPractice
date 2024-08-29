import { useEffect, useState } from "react";
import { Text, TextInput, View } from "react-native";

const HighlightableText = ({input, style, handler, highlight, highlightColor, text}) => {
  const [size, setSize] = useState({width: 0, height: 0});
  useEffect(() => {
    if (size.height)
    setSize(prev => (
      {
        width: text.length * (style.fontSize / 2), 
        height: size.height
      }
    ));
  }, [text]);

  return (
    <View
      style={{
        position: 'relative',
      }}
    >
    {input && <TextInput
      onLayout={(event) => {
        const {width, height} = event.nativeEvent.layout;
        setSize({width: text.length * (style.fontSize / 2), height: height});
      }}
      textAlign={style.textAlignment}
      multiline={true}
      style={style}
      value={text}
      onChangeText={handler}
    />}
    {!input && <Text
      onLayout={(event) => {
        const {width, height} = event.nativeEvent.layout;
        setSize({width: width, height: height});
      }}
      style={style}
    > {text} </Text>}
    {highlight && (
      <View
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: size.width,
          height: size.height,
          backgroundColor: "black",
        }}
      />
    )}
    </View>
  );
}

export default HighlightableText;