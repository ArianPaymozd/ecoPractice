import { Text, TextInput, View, Pressable, TouchableOpacity } from "react-native"
import HighlightableText from "../../create/Canvas/tools/HighlightableText"
import { useUniversalState } from "../../../Context"
import { get } from "react-native/Libraries/TurboModule/TurboModuleRegistry"
import EcoEdit from '../../assets/icons/EcoEdit.svg'


const WildlifeSearch = ({element, handler}) => {
  const {
    deviceHeight,
    deviceWidth,
    getResponsiveWidth,
    getResponsiveHeight,
  } = useUniversalState()
	
	return (
		!element['answer_wildlifeSearch'] ? (
			<Pressable
				onPress={() => handler(element.elementID)}
				style={{
					paddingVertical: getResponsiveHeight(12),
					paddingHorizontal: getResponsiveWidth(16),
					borderRadius: 7, 
					borderWidth: 1.25, 
					borderColor: "#c8c8c8",
					height: getResponsiveHeight(112),
					width: element.width,
				}}
			>
				<Text
					style={{
						fontSize: getResponsiveHeight(14),
						fontStyle: "italic",
						color: "#717171",
					}}
				>
					Search wildlife...
				</Text>
			</Pressable>
		) : (
			<View style={{
				flexDirection: 'row',
				alignItems: 'center',
			}}>
				<Text>
					Results
				</Text>
			</View>
		)
	)
}

export default WildlifeSearch