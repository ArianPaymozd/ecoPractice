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
				height: getResponsiveHeight(height),
				width: getResponsiveWidth(width),
			}}
    >
			{images ? 
				<>
					<Image
						style={{
							height: getResponsiveHeight(height),
							width: getResponsiveWidth(width),
							position: 'absolute',
							bottom: backBottom,
							left: backLeft,
							borderRadius: 1,
							borderWidth: border ? 3 : 0,
							borderColor: border ? '#76B1CC' : 'transparent',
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
						}}
						source={{ uri: frontImage }}
					/>
				</>
			:
				<>
					<View
						style={{
							height: getResponsiveHeight(height),
							width: getResponsiveWidth(width),
							position: 'absolute',
							bottom: backBottom,
							left: backLeft,
							borderRadius: 1,
							backgroundColor: '#afafaf',
						}}
					/>
					<View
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
							backgroundColor: '#afafaf',
						}}
					/>
				</>
		}
    </TouchableOpacity>
  );
};

export default TwoPhotoDisplay;