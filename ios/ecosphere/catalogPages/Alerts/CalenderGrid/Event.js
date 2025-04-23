import { Text, View } from "react-native"

const Event = ({event}) => {
  return (
    <View
      style={{
        backgroundColor: event.color,
        height: 40,
        width: "100%"
      }}
    >
      <Text
        style={{
          color: "#F1F1F1",
          fontSize: 16,
          fontWeight: "bold",
        }}
      >{event.title}</Text>
    </View>
  )
}

export default Event