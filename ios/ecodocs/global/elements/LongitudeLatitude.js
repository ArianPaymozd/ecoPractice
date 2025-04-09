import { Text, TextInput, View, Pressable, TouchableOpacity } from "react-native"
import HighlightableText from "../../create/Canvas/tools/HighlightableText"
import { useUniversalState } from "../../../Context"
import { get } from "react-native/Libraries/TurboModule/TurboModuleRegistry"
import EcoRetry from '../../assets/icons/EcoRetry.svg'


const LongitudeLatitude = ({element, handler}) => {
  const {
    deviceHeight,
    deviceWidth,
    getResponsiveWidth,
    getResponsiveHeight,
  } = useUniversalState()
	
	return (
		!element.answer_lat && !element.answer_lng ? (
			<Pressable
				onPress={() => handler(element.elementID)}
				style={{
					paddingVertical: getResponsiveHeight(10),
					borderWidth: 2.25,
					borderColor: '#76B1CC',
					borderRadius: 4,
					width: getResponsiveWidth(228),
					alignItems: 'center',
				}}
			>
				<Text
					style={{
						fontFamily: 'Inter',
						fontSize: getResponsiveHeight(14),
						color: '#76B1CC',
						fontWeight: '600',
					}}
				>
					Retrieve Longitude/Latitude
				</Text>
			</Pressable>
		) : (
			<View style={{
				flexDirection: 'row',
				alignItems: 'center',
				justifyContent: 'space-between',
			}}>
				<View style={{
					borderBottomColor: '#c8c8c8',
					borderBottomWidth: 1.25,
					width: element.required ? "42%" : "45%",
				}}>
					<Text style={{
						color: 'black',
						fontSize: getResponsiveHeight(14),
						fontFamily: 'Inter',
						paddingBottom: getResponsiveHeight(12),
					}}>
						{element['answer_lat']}
					</Text>
				</View>

				<View style={{
					borderBottomColor: '#c8c8c8',
					borderBottomWidth: 1.25,
					width: element.required ? "42%" : "45%",
				}}>
					<Text style={{
						color: 'black',
						fontSize: getResponsiveHeight(14),
						fontFamily: 'Inter',
						paddingBottom: getResponsiveHeight(12),
					}}>
						{element['answer_lat']}
					</Text>
				</View>
				
				<TouchableOpacity
					onPress={() => handler(element.elementID)}
				>
					<EcoRetry />
				</TouchableOpacity>
			</View>
		)
	)
}

export default LongitudeLatitude