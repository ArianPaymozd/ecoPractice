import { Text, TextInput, View, Pressable, TouchableOpacity } from "react-native"
import HighlightableText from "../../create/Canvas/tools/HighlightableText"
import { useUniversalState } from "../../../Context"
import { get } from "react-native/Libraries/TurboModule/TurboModuleRegistry"
import EcoEdit from '../../assets/icons/EcoEdit.svg'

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
				width: "100%",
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
				{hasSelectedItems
					? Object.keys(checkedItems).filter(key => checkedItems[key]).join(', ')
					: "Add scientific names of wildlife species"
				}
			</Text>
		</TouchableOpacity>
	)
}

export default WildlifeSearch
