import { Text, TouchableOpacity, View } from "react-native";
import EcoButton from "../../../../../../ecoUI/EcoButton";
import Popup from "../../../../../../ecoUI/Popup";
import { useUniversalState } from "../../../../../../Context";
import { closeUnsortedArchive } from "../../../../../slices/projectRenderSlice";
import { useDispatch } from "react-redux";

const ItemDelete = ({ useUnsortedHelpers }) => {
	const {
    getResponsiveHeight,
    getResponsiveWidth,
    deviceHeight,
    deviceWidth,
  } = useUniversalState();

	const {
		selectedItems, setSelectedItems,
		deletingSelectedItems, setDeletingSelectedItems,
		showSelectorTab, setShowSelectorTab,



		handleArchive,

	} = useUnsortedHelpers;

	const dispatch = useDispatch();

	return (
		<Popup
			title='Archive Selected Items?'
			subtext= 'Archived items will be permanently deleted after 30 days of being archived. You can access the  archive at the top right of the main projects screen.'
		>
			<View style={{
				flexDirection: 'row',
				justifyContent: 'space-between',
			}}>
				<EcoButton
					subtext='Cancel'
					borderColor='#707070'
					border={true}
					onPress={() => dispatch(closeUnsortedArchive())}
				/>
				<EcoButton
					subtext='Archive'
					color='#cf6679'
					onPress={() => {
						handleArchive();
						
					}}
				/>
			</View>
		</Popup>
	);
}

export default ItemDelete;