import { Keyboard, KeyboardAvoidingView, Platform, Pressable, View, TouchableOpacity, Text } from 'react-native';
import Animated, { FadeIn, FadeOut, SlideInDown, SlideOutDown } from 'react-native-reanimated';
import { useUniversalState } from '../Context';
import EcoRightArrow from '../assets/EcoRightArrow';

const DataSelection = ({

		dataTitle,
		dataSubtext,
		onPress,
		width=358,
		topValue=false,
		middleValue=false,
		bottomValue=false,

	}) => {

	const { 
		getResponsiveWidth, 
		getResponsiveHeight,
		getResponsiveTabletHeight,
		getResponsiveTabletWidth,
		isTablet,
	} = useUniversalState();

	return (
		<TouchableOpacity
			onPress={onPress}
			style={{
				paddingVertical: isTablet ? getResponsiveTabletHeight(20) : getResponsiveHeight(20),
				paddingHorizontal: isTablet ? getResponsiveTabletWidth(16) : getResponsiveWidth(16),
				backgroundColor: 'rgba(0, 0, 0, 0.29)',
				borderColor: '#3f3f3f',
				flexDirection: 'row',
				justifyContent: 'space-between',
				borderTopLeftRadius: topValue ? 5 : 0,
				borderTopRightRadius: topValue ? 5 : 0,
				borderBottomLeftRadius: bottomValue ? 5 : 0,
				borderBottomRightRadius: bottomValue ? 5 : 0,
				width: getResponsiveWidth(width),
				borderTopWidth: bottomValue || middleValue ? 0.5 : 0,
				borderBottomWidth: topValue || middleValue ? 0.5 : 0,
				alignItems: 'center',
			}}
		>
			<View style={{
				flexDirection: 'column',
			}}>
				<Text style={{
					fontSize: isTablet ? getResponsiveTabletHeight(16) : getResponsiveHeight(14),
					color: '#f1f1f1',
					fontFamily: 'Poppins-SemiBold',
					maxWidth: isTablet ? getResponsiveTabletWidth(608) : getResponsiveWidth(292),
				}}>
					{dataTitle}
				</Text>

				<Text style={{
					fontSize: isTablet ? getResponsiveTabletHeight(15) : getResponsiveHeight(13),
					color: '#ededed',
					fontFamily: 'Poppins-Italic',
					maxWidth: isTablet ? getResponsiveTabletWidth(608) : getResponsiveWidth(292),
					marginTop: isTablet ? getResponsiveTabletHeight(8) : getResponsiveHeight(8),
				}}>
					{dataSubtext}
				</Text>
			</View>

			<EcoRightArrow 
				height={isTablet ? getResponsiveTabletHeight(16) : getResponsiveHeight(12)}
			/>

		</TouchableOpacity>
	)
}

export default DataSelection;

