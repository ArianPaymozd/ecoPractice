import { Text, View } from "react-native"
import SlideUp from "../../../universalComponents/SlideUp"

const Modal = () => {
  return (
    <SlideUp>
      <View>
        <Text
          style={{
            fontSize: 24,
            fontWeight: 'Poppins-Bold',
            color: 'white',
          }}
        >
          Modal
        </Text>
      </View>
    </SlideUp>
  )
}

export default Modal