import { TextInput } from "react-native"

const TextClipart = (data, selected = false, handler = () => {}) => {
  return (
    <TextInput 
      editable = {selected}
      style={{
        width: "100%",
        height: "100%",
        color: "black",
        borderWidth: 1
      }}
      value = {data.text}
      onChangeText = {handler}
    />
  )
}

export default TextClipart