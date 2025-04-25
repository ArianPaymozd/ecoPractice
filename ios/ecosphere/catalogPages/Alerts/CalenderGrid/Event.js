import { Pressable, Text, Touchable, TouchableOpacity, View, ImageBackground } from 'react-native';
import { useUniversalState } from "../../../../Context"
import { useDispatch } from 'react-redux';

const Event = ({event}) => {
  const {
    getResponsiveHeight,
    getResponsiveWidth,
		deviceHeight,
		deviceWidth,
  } = useUniversalState();

  const dispatch = useDispatch();
  
  return (
    <View
      style={{
        backgroundColor: event.color ? event.color : "#8f8f8f",
        padding: getResponsiveHeight(2),
        width: "100%"
      }}
    >
      <Text
        style={{
          color: "#171717",
          fontSize: getResponsiveHeight(11),
          fontFamily: "Poppins-Regular",
        }}
      >
        {event.eventID ? event.title : `${event.formName} due`}
      </Text>
    </View>
  )
}

export default Event