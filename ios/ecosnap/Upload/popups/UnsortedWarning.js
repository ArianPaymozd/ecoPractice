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
		setUploadState,
	} = useGlobalState()

	const {
		setShowUnsortedWarning, 
		showNamingUnsorted, setShowNamingUnsorted,



		clearPhotos,



		handleDeleteOneOff,
		handleClearPhotoInstance,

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
						setShowUnsortedWarning(false);
					}}
				/>
				<EcoButton
					subtext='Leave'
					onPress={async() => {
						setShowNamingUnsorted(false);
						setShowUnsortedWarning(false);
						clearPhotos();
						await handleClearPhotoInstance();
						setUploadState('camera');
					}}
					color= {'#CF6679'}
					textColor={'#f1f1f1'}
				/>
			</View>
		</Popup>
	)
}

export default UnsortedWarning