import { Text, TextInput, View, Pressable, TouchableOpacity, Image } from "react-native"
import HighlightableText from "../../create/Canvas/tools/HighlightableText"
import { useUniversalState } from "../../../Context"
import { get } from "react-native/Libraries/TurboModule/TurboModuleRegistry"
import EcoRetry from '../../assets/icons/EcoRetry.svg'


const ImageComponent = ({element}) => {
  const {
    deviceHeight,
    deviceWidth,
    getResponsiveWidth,
    getResponsiveHeight,
  } = useUniversalState()
	
	return (
		<View>
			{element.image === null &&
				<View />
			}
			 
			{element.image !== null &&
				<Image 
					source={{ uri: typeof element.image === "string" ? element.image : element.image.uri }} 
					style={{
						width: element.required ? "97%" : "100%",
						height: getResponsiveHeight(168),
					}}
				/>
			}
		</View>
	)
}

export default ImageComponent 