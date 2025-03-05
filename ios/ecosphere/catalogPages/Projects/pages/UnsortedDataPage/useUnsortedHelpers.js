import { useEffect, useState } from "react";
import { useUniversalState } from "../../../../../Context";
import { useDispatch } from "react-redux";
import { useGlobalState } from "../../../../Context";
import { replacePopupMsg, triggerPopupMsgClear } from "../../../../../slices/globalValuesSlice";
import { openMoveUnsortedDataAction, replaceNewUnsortedName, closeMoveUnsortedDataAction, closeUnsortedRename, closeUnsortedSlideUpAction,} from "../../../../slices/projectRenderSlice";
import Config from "../../../../../Config";
import AsyncStorage from '@react-native-async-storage/async-storage';




const useUnsortedHelpers = (useProjectHelpers) => {

	//CONTEXT VALUES
	const {
		setShowMainNav,
	} = useGlobalState();

	const {
		selectedUnsortedItem,
		newUnsortedName,



	} = useProjectHelpers;
	
	const dispatch = useDispatch();

	// STATE VALUES
	
	const [showSelectorTab, setShowSelectorTab] = useState(false);
	const [selectedItems, setSelectedItems] = useState([]);
	const [deletingSelectedItems, setDeletingSelectedItems] = useState(false);


	// HANDLERS
	const handleToggleMoveDropdown = (status) => {
		if (status) {
			dispatch(openMoveUnsortedDataAction());
		} else {
			dispatch(closeMoveUnsortedDataAction());
		}
		setShowMainNav(!status);
	}

	const handleMove = async () => {
		
	}

	const handleSetUnsortedRename = (name) => {
		dispatch(replaceNewUnsortedName(name))
	}

	const handleRenameItem = async () => {
		if (selectedUnsortedItem.stationID) {
			await fetch(`${Config.ECOSNAP_SERVER}/api/station/rename`, {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
					Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
				},
				body: JSON.stringify({
					stationID: selectedUnsortedItem.stationID,
					newName: newUnsortedName,
				}),
			});
		}
		if (selectedUnsortedItem.formID) {
			await fetch(`${Config.ECODOCS_SERVER}/api/forms/update`, {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
					Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
				},
				body: JSON.stringify(
					{
						formID: selectedUnsortedItem.formID,
						key: "formName",
						value: newUnsortedName
					}
				),
			});
		}
		dispatch(closeUnsortedRename());
		dispatch(closeUnsortedSlideUpAction());
		dispatch(replacePopupMsg({ message: `Name saved!`, success: true }));
		dispatch(triggerPopupMsgClear());

	}


	return {
		showSelectorTab, setShowSelectorTab,
		selectedItems, setSelectedItems,
		deletingSelectedItems, setDeletingSelectedItems,




		handleToggleMoveDropdown,
		handleRenameItem,
		handleSetUnsortedRename,
	}
}

export default useUnsortedHelpers;