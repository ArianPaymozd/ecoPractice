import { Text, TextInput, View, Pressable, TouchableOpacity } from "react-native"
import HighlightableText from "../../create/Canvas/tools/HighlightableText"
import { useUniversalState } from "../../../Context"
import { get } from "react-native/Libraries/TurboModule/TurboModuleRegistry"
import EcoRetry from '../../assets/icons/EcoRetry.svg'


const Precipitation = ({element, handler}) => {
  const {
    deviceHeight,
    deviceWidth,
    getResponsiveWidth,
    getResponsiveHeight,
  } = useUniversalState()
	
	return (
		!element['answer_precipitation'] && element['answer_precipitation'] !== 0 ? (
			<Pressable
				onPress={() => handler(element.elementID)}
				style={{
					paddingVertical: getResponsiveHeight(10),
					borderWidth: 2.25,
					borderColor: '#76B1CC',
					borderRadius: 4,
					width: getResponsiveWidth(188),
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
					Retrieve Precipitation
				</Text>
			</Pressable>
		) : (
			<View style={{
				flexDirection: 'row',
				alignItems: 'center',
			}}>
				<View style={{
					borderBottomColor: '#c8c8c8',
					borderBottomWidth: 1.25,
					width: '50%',
				}}>
					{element['answer_precipitation'] === 0 ? (
						<Text style={{
							color: 'black',
							fontSize: getResponsiveHeight(15),
							fontFamily: 'Inter',
							paddingBottom: getResponsiveHeight(12),
							fontStyle: 'italic',
						}}>
							N/A
						</Text>
					) :	
						(
						<Text style={{
							color: 'black',
							fontSize: getResponsiveHeight(15),
							fontFamily: 'Inter',
							paddingBottom: getResponsiveHeight(12),
						}}>
							{element['answer_precipitation']} in
						</Text>
						)
					}
				</View>
				
				<TouchableOpacity
					onPress={() => handler(element.elementID)}
					style={{
						marginLeft: getResponsiveWidth(12),
					}}
				>
					<EcoRetry />
				</TouchableOpacity>
			</View>
		)
	)
}

export default Precipitation