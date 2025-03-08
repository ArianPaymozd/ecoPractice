import { Keyboard, KeyboardAvoidingView, Platform, Pressable, View, TouchableOpacity, Text, Image } from 'react-native';
import Animated, { FadeIn, FadeOut, SlideInDown, SlideOutDown } from 'react-native-reanimated';
import { useUniversalState } from '../Context';
import * as Device from 'expo-device';


const TwoPhotoDisplay = ({ 
	frontImage,
	backImage,
	width,
	height,
	frontLeft=19,
	frontTop=-10, 
	backLeft=0,
	backBottom=-10, 
	onPress,
	images=true,
	border=false,
	mainHeight,
	mainWidth, 
}) => {
  
  const { 
    deviceHeight, 
    deviceWidth, 
    getResponsiveWidth, 
    getResponsiveHeight,
    getResponsiveTabletHeight,
    getResponsiveTabletWidth,
  } = useUniversalState();
  
  return ( 
		<TouchableOpacity
		onPress={onPress}
		style={{
			height: getResponsiveHeight(mainHeight),
			width: getResponsiveWidth(mainWidth),
			position: 'relative',
		}}
	>
		<View style={{ flex: 1 }}>
			{images && (
				<>
					<Image
						style={{
							height: getResponsiveHeight(height),
							width: getResponsiveWidth(width),
							position: 'absolute',
							bottom: backBottom,
							left: backLeft,
							borderRadius: 1,
							zIndex: 1,
						}}
						source={{ uri: backImage }}
					/>
					<Image
						style={{
							height: getResponsiveHeight(height),
							width: getResponsiveWidth(width),
							position: 'absolute',
							top: frontTop,
							left: frontLeft,
							borderRadius: 1,
							shadowColor: '#000',
							shadowOffset: { width: -4, height: -4 },
							shadowOpacity: 0.35,
							zIndex: 2,
						}}
						source={{ uri: frontImage }}
					/>
				</>
			)}
		</View>

		{border && (
			<View
				style={{
					position: 'absolute',
					top: 0,
					left: 0,
					height: getResponsiveHeight(mainHeight),
					width: getResponsiveWidth(mainWidth),
					borderWidth: 3,
					borderColor: '#76B1CC',
					borderRadius: 2,
					zIndex: 3, 
				}}
			/>
		)}
	</TouchableOpacity>
  );
};

export default TwoPhotoDisplay;