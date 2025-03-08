import { Text, TextInput, TouchableOpacity, View, TouchableWithoutFeedback, Keyboard} from "react-native"
import { useDispatch } from "react-redux";
import { useUniversalState } from "../../../../Context";
import Popup from "../../../../ecoUI/Popup";
import EcoButton from "../../../../ecoUI/EcoButton";

const UnsortedWarning = ({useCanvasHelpers}) => {
  const {
		getResponsiveHeight,
	}	 = useUniversalState();

	const {
		setShowUnsortedWarning, 



		handleDeleteOneOff,

	} = useCanvasHelpers

	const dispatch = useDispatch();

	return (
		<Popup
			title='Hold on!'
			subtext='Leaving will result in the loss of your progress.'
		>
			<View style={{
				flexDirection: 'row',
				justifyContent: 'space-between',
				alignItems: 'center',
			}}>
				<EcoButton 
					subtext={'Back'}
					borderColor='#707070'
					border={true}
					onPress={() => {
						setShowUnsortedWarning(false);
					}}
				/>
				<EcoButton
					subtext='Leave'
					onPress={async() => {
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