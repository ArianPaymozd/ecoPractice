import { Text, TextInput, View, Pressable, TouchableOpacity } from "react-native"
import { useUniversalState } from "../../../../Context"

const WildlifeSearch = ({ element, handler, onPress, checkedItems }) => {
	const {
		deviceHeight,
		deviceWidth,
		getResponsiveWidth,
		getResponsiveHeight,
	} = useUniversalState()

	const hasSelectedItems = checkedItems && Object.values(checkedItems).some(value => value === true)

	return (
		<TouchableOpacity 
			onPress={onPress}
			style={{
				flexDirection: 'row',
				width: element.required ? "97%" : "100%",
				height: getResponsiveHeight(125),
				borderWidth: 1.25,
				borderColor: '#c8c8c8',
				borderRadius: 7,
				padding: getResponsiveHeight(16),
			}}
		>
			<Text
				style={{
					fontStyle: 'italic',
					color: hasSelectedItems ? '#000000' : '#a5a5a5',
					fontSize: getResponsiveHeight(14),
					fontFamily: 'Poppins-Italic'
				}}
			>
				{element.answer
					? Object.keys(element.answer).join(', ')
					: "Add scientific names of wildlife species"
				}
			</Text>
		</TouchableOpacity>
	)
}

export default WildlifeSearch
