import { Text, TextInput, TouchableOpacity, View, TouchableWithoutFeedback, Keyboard} from "react-native"
import { useUniversalState } from "../../../Context"
import { useGlobalState } from "../../Context"
import EcoButton from "../../../ecoUI/EcoButton"
import { useDispatch } from "react-redux";
import Popup from "../../../ecoUI/Popup"
import { replaceAppState } from "../../../slices/globalValuesSlice"

const UnsortedRetry = ({useUploadHelpers}) => {
  const {
		getResponsiveHeight,
	}	 = useUniversalState();

	const {
		setShowUnsortedWarning, 
		showNamingUnsorted, setShowNamingUnsorted,



		handleDeleteOneOff,

	} = useUploadHelpers

	const dispatch = useDispatch();

	return (
		<Popup
			title='Go back?'
			subtext="Your photos will be lost and you'll have to start over."
		>
			<View style={{
				flexDirection: 'row',
				justifyContent: 'space-between',
				alignItems: 'center',
			}}>
				<EcoButton 
					subtext={'Cancel'}
					borderColor='#707070'
					border={true}
					onPress={() => {
					}}
				/>
				<EcoButton
					subtext='Go back'
					onPress={async() => {

					}}
					color= {'#CF6679'}
					textColor={'#f1f1f1'}
				/>
			</View>
		</Popup>
	)
}

export default UnsortedRetry