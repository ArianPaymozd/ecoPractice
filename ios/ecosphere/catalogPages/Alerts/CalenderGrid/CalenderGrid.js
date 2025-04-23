import { View } from "react-native"
import DateBox from "./DateBox"

const CalenderGrid = () => {
  const days = Array(31).fill(0)
  return (
    <View>
      {days.map((_, index) => {
        return <DateBox date={index + 1} />
      })}
    </View>
  )
}

export default CalenderGrid