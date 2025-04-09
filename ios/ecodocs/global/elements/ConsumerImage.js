import { Text, TextInput, View, Pressable, TouchableOpacity, Alert, Image } from "react-native"
import HighlightableText from "../../create/Canvas/tools/HighlightableText"
import { useUniversalState } from "../../../Context"
import { get } from "react-native/Libraries/TurboModule/TurboModuleRegistry"
import EcoEmptyPic from '../../assets/icons/EcoEmptyPic.svg'
import * as ImagePicker from 'expo-image-picker';


const ConsumerImage = ({element, handler}) => {
  const {
    deviceHeight,
    deviceWidth,
    getResponsiveWidth,
    getResponsiveHeight,
  } = useUniversalState()

	const getConsumerImage = () => {
		Alert.alert(
      'Select Image Source',
      'Choose an option to select an image.',
      [
        {
          text: 'Take Photo',
          onPress: () => handler(element.elementID, 'camera'),
        },
        {
          text: 'Choose from Library',
          onPress: () => handler(element.elementID, 'library'),
        },
        {
          text: 'Cancel',
          style: 'cancel',
        },
      ],
      { cancelable: true }
    );
  };
	
	return (
		!element.answer_image ? (
			<Pressable
				onPress={() => getConsumerImage()}
				style={{
					paddingVertical: getResponsiveHeight(10),
					borderWidth: 2.25,
					borderColor: '#a5a5a5',
					borderRadius: 3,
					width: element.required ? "97%" : "100%",
					alignItems: 'center',
					justifyContent: 'center',
					flexDirection: 'column',
					height: getResponsiveHeight(160),
					borderStyle: 'dashed',
				}}
			>
				<EcoEmptyPic 
					fill='#a5a5a5'
				/>
				<Text
					style={{
						fontSize: getResponsiveHeight(14),
						color: '#9a9a9a',
						marginTop: getResponsiveHeight(20),
						fontStyle: 'italic',
					}}
				>
					Upload Image
				</Text>
			</Pressable>
		) : (
			<Pressable 
				onPress={() => getConsumerImage()}
			>
				<Image 
          
          source={{uri: typeof element.answer_image === "string" ? element.answer_image : element.answer_image.uri}}
          style={{
            width: getResponsiveWidth(358),
            height: getResponsiveHeight(201),
          }}
        />
			</Pressable>
		)
	)
}

export default ConsumerImage