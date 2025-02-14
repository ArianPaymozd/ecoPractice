import { useEffect, useRef } from "react";
import { TextInput, View } from "react-native"

const TextClipart = ({data, selected = false, handler = () => {}, useDrawHelpers}) => {
  const inputRef = useRef(null);
  const {
    focused, setFocused
  } = useDrawHelpers


  useEffect(() => {
    if (!selected) return
    if (focused) {
      inputRef?.current.focus();
    } else {
      inputRef?.current?.blur();
    }
  }, [focused, selected]);

  return (
    <View>
      <TextInput
        ref={inputRef}
        editable={selected}
        style={{
          width: "100%",
          color: "black",
        }}
        value={data.text}
        onChangeText={handler}
        keyboardAppearance='dark'
      />
    </View>
  )
}

export default TextClipart