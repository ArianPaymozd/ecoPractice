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
					source={{ uri: element.image.uri }} 
					style={{
						width: getResponsiveWidth(358),
						height: getResponsiveHeight(168),
					}}
				/>
			}
		</View>
	)
}

export default ImageComponent 