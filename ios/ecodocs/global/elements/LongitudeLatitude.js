import { Text, TextInput, View, Pressable } from "react-native"
import HighlightableText from "../../create/Canvas/tools/HighlightableText"
import { useUniversalState } from "../../../Context"
import { get } from "react-native/Libraries/TurboModule/TurboModuleRegistry"


const LongitudeLatitide = ({element, handler}) => {
  const {
    deviceHeight,
    deviceWidth,
    getResponsiveWidth,
    getResponsiveHeight,
  } = useUniversalState()
  return (
		<Pressable
			style={{
				paddingVertical: getResponsiveHeight(10),
				paddingHorizontal: getResponsiveWidth(16),
				borderWidth: 2,
				borderColor: '#76B1CC',
				borderRadius: 4,
			}}
		>
			<Text style={{
				fontFamily: 'Inter', 
				fontSize: getResponsiveHeight(14),
				color: '#76B1CC',
			}}>
				Retrieve Longitude/Latitude
			</Text>
		</Pressable>
  )
}

export default LongitudeLatitide