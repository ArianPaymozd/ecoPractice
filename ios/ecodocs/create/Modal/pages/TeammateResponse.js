import { Pressable, ScrollView, Text, Touchable, TouchableOpacity, View } from "react-native"
import { useUniversalState } from "../../../../Context"

import EcoBackArrow from '../../../../assets/EcoBackArrow.svg';

const TeammateResponse = ({useModalHelpers}) => {
	const {
		deviceWidth,
		deviceHeight,
		getResponsiveWidth,
		getResponsiveHeight,
		surveys,
	} = useUniversalState()
	
	const {
		modalDoc,
		setShowTeammateResponse,
		responseElements, setResponseElements,
		responseInfo, setResponseInfo,



		styles,
	} = useModalHelpers
	
	return (
		<View
			style={{
				height: deviceHeight,
				width: deviceWidth,
				position: 'absolute',
				top: 0,
				left: 0,
				// justifyContent: 'center',
				// alignItems: 'center',
				backgroundColor: '#1E1E1E',
				zIndex: 30,
			}}
		>
			<View style={{
				flexDirection: 'row',
				alignItems: 'center',
				marginTop: getResponsiveHeight(76),
				paddingHorizontal: getResponsiveWidth(16),
			}}>
				<TouchableOpacity
					onPress={() => setShowTeammateResponse(false)}
				>
					<EcoBackArrow />
				</TouchableOpacity>
				<Text style={{
					...styles.headerText,
					marginLeft: getResponsiveWidth(16),
					fontSize: getResponsiveHeight(18),
				}}>
					{modalDoc.formName}
				</Text>
			</View>
			<Text style={{
				color: '#cccccc',
				fontSize: getResponsiveHeight(12),
				fontFamily: 'Poppins-Regular',
				marginTop: getResponsiveHeight(8),
				paddingBottom: getResponsiveHeight(16),
			}}>
				Completed by: {responseInfo.userName}
			</Text>
			<ScrollView style={{
				height: getResponsiveHeight(709),
				width: deviceWidth,
				paddingHorizontal: getResponsiveWidth(16),
				backgroundColor: 'white',
			}}>
				<Pressable>
					{
						responseElements.map((element, index) => {
							return (
								<View style={{
									marginTop: getResponsiveHeight(60),
								}}>
									{element}
								</View>
							);
						})
					}
				</Pressable>
			</ScrollView>
			{/* <View style={{marginTop: getResponsiveHeight(32)}}/> */}
		</View>
	)
}