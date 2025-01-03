import { TouchableOpacity, View } from "react-native";
import { useUniversalState } from "../Context"

const SvgButton = ({ onPress, children, style = {}, hitSlop }) => {
  const {
    getResponsiveHeight,
  } = useUniversalState();
  return (
    <TouchableOpacity
      hitSlop={hitSlop || getResponsiveHeight(15)}
      onPress={onPress}
      style={style}
    >
      <View>{children}</View>
    </TouchableOpacity>
  );
}

export default SvgButton;