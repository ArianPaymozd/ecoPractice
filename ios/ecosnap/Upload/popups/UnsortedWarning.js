import { Text, TextInput, TouchableOpacity, View, TouchableWithoutFeedback, Keyboard} from "react-native"
import { useUniversalState } from "../../../Context"
import { useGlobalState } from "../../Context"
import EcoButton from "../../../ecoUI/EcoButton"
import { useDispatch } from "react-redux";
import Popup from "../../../ecoUI/Popup"
import { replaceAppState } from "../../../slices/globalValuesSlice"

const UnsortedWarning = ({useUploadHelpers}) => {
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
			title='Hold on!'
			subtext='Leaving will result in the loss of your work.'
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
						setShowUnsortedWarning(false);
					}}
				/>
				<EcoButton
					subtext='Leave'
					onPress={async() => {
						setShowNamingUnsorted(false);
						await handleDeleteOneOff();
						dispatch(replaceAppState(0));
					}}
					color= {'#CF6679'}
					textColor={'#f1f1f1'}
				/>
			</View>
		</Popup>
	)
}

export default UnsortedWarning