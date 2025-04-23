import { Text, View } from "react-native"
import { useUniversalState } from "../../../../Context"
import Event from "./Event"

const DateBox = ({date}) => {
  const {
    events 
  } = useUniversalState()


  return (
    <View>
      <Text>{date}</Text>
      {events.filter(e => e.dateStart <= date && e.dateEnd >= date).map((event, index) => {
        return (
          <Event event={event} key={index} />
        )
      })}
    </View>
  )
}

export default DateBox