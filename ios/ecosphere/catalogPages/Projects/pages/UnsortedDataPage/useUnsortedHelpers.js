import { useEffect, useState } from "react";
import { useUniversalState } from "../../../../../Context";
import { useDispatch } from "react-redux";
import { useGlobalState } from "../../../../Context";
import { replacePopupMsg, triggerPopupMsgClear } from "../../../../../slices/globalValuesSlice";
import { replaceUnsortedMoveData, closeUnsortedSelectBlueFrame, openUnsortedSelectBlueFrame, closeUnsortedDataAction, closeUnsortedArchive, replaceUnsortedData, replaceSelectedUnsortedItem, openMoveUnsortedDataAction, replaceNewUnsortedName, closeMoveUnsortedDataAction, closeUnsortedRename, closeUnsortedSlideUpAction,} from "../../../../slices/projectRenderSlice";
import Config from "../../../../../Config";
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
	deleteStation,
} from '../../../../helpers/fetchHelpers';


const useUnsortedHelpers = (useProjectHelpers) => {

	//CONTEXT VALUES
	const {
		updateStations,
		projects, 
	} = useUniversalState();

	const {
		setShowMainNav,
		getProjectStations,
		getProjectDocs,

	} = useGlobalState();

	const {
		selectedUnsortedItem,
		newUnsortedName,
		unsortedData,
		selectedProjectLocation,
		unsortedSelectBlueFrame,
		unsortedMoveData,



	} = useProjectHelpers;
	
	const dispatch = useDispatch();

	// STATE VALUES
	
	const [showSelectorTab, setShowSelectorTab] = useState(false);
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

	const handleToggleBlueFrame = (status) => {
		if (status) {
			dispatch(openUnsortedSelectBlueFrame());
		} else {
			dispatch(closeUnsortedSelectBlueFrame());
		}
	}

	const handleMultiSelect = (item) => {
		let newSelectedItems = [];

		if (unsortedSelectBlueFrame) {
			newSelectedItems = [...unsortedMoveData, item]
			dispatch(replaceUnsortedMoveData(newSelectedItems));
		} else {
			newSelectedItems = unsortedMoveData.filter((data) => data !== item);
			dispatch(replaceUnsortedMoveData(newSelectedItems));
		}

		//for the move picker, pass unsortedmovedata as the selected item?
	}

	const handleMultiItemMove = async (projectName) => {

		const projectInfo = projects.find((project) => project.projectName === projectName);

		unsortedMoveData.forEach(async (item) => {
			if (selectedUnsortedItem.stationID) {
				await fetch(`${Config.ECOSNAP_SERVER}/api/station/assign`, {
					method: 'POST',
					headers: {
						'Content-Type': 'application/json',
						Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
					},
					body: JSON.stringify({
						stationID: selectedUnsortedItem.stationID,
						projectID: projectInfo.projectID,
						projectName: projectInfo.projectName,
					}),
				});
	
				await updateStations(projectInfo.projectID);
	
			}
	
			if (selectedUnsortedItem.formID) {
				await fetch(`${Config.ECODOCS_SERVER}/api/forms/move`, {
					method: 'POST',
					headers: {
						'Content-Type': 'application/json',
						Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
					},
					body: JSON.stringify({
						formID: selectedUnsortedItem.formID,
						projectID: projectInfo.projectID,
					}),
				});
	
				await getProjectDocs(projectInfo.projectID);
	
			}

		});

		dispatch(closeMoveUnsortedDataAction());
		setShowSelectorTab(false);
		dispatch(replacePopupMsg({ message: `Data moved!`, success: true }));
		dispatch(triggerPopupMsgClear());

	}

	const handleMove = async (projectName) => {

		const projectInfo = projects.find((project) => project.projectName === projectName);

		if (selectedUnsortedItem.stationID) {
			
			await fetch(`${Config.ECOSNAP_SERVER}/api/station/assign`, {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
					Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
				},
				body: JSON.stringify({
					stationID: selectedUnsortedItem.stationID,
					projectID: projectInfo.projectID,
					projectName: projectInfo.projectName,
				}),
			});

			await updateStations(projectInfo.projectID);

		}

		if (selectedUnsortedItem.formID) {
			await fetch(`${Config.ECODOCS_SERVER}/api/forms/move`, {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
					Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
				},
				body: JSON.stringify({
					formID: selectedUnsortedItem.formID,
					projectID: projectInfo.projectID,
				}),
			});

			await getProjectDocs(projectInfo.projectID);

		}

		dispatch(closeMoveUnsortedDataAction());
		dispatch(closeUnsortedDataAction());
		dispatch(replacePopupMsg({ message: `Data moved!`, success: true }));
		dispatch(triggerPopupMsgClear());

	}

	const handleSetUnsortedRename = (name) => {
		dispatch(replaceNewUnsortedName(name))
	}

	const handleArchive = async () => {
		let stationInfo = null
		let docsInfo = null
		let newUnsortedData = null

		if (selectedUnsortedItem.stationID) {
			await deleteStation(selectedUnsortedItem.stationID);
			await updateStations(selectedUnsortedItem.projectID);
			stationInfo = await getProjectStations(selectedUnsortedItem.projectID);
			stationInfo = stationInfo.find(station => station.stationID === selectedUnsortedItem.stationID);
			dispatch(replaceSelectedUnsortedItem(stationInfo));
		
			
			newUnsortedData = unsortedData.filter(item => item.stationID !== selectedUnsortedItem.stationID);
			dispatch(replaceUnsortedData(newUnsortedData));

		} 

		if (selectedUnsortedItem.formID) {
			await fetch(`${Config.ECODOCS_SERVER}/api/forms/archive`, {
				method: 'POST',
				headers: {
					Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
					'Content-Type': 'application/json',
				},
				body: JSON.stringify({
					formID: selectedUnsortedItem.formID,
					status: true,
				}),
			})
			await getProjectDocs(selectedUnsortedItem.projectID);
			docsInfo = await getProjectDocs(selectedUnsortedItem.projectID);
			docsInfo = docsInfo.find(doc => doc.formID === selectedUnsortedItem.formID);
			dispatch(replaceSelectedUnsortedItem(docsInfo));
			
			newUnsortedData = unsortedData.filter(item => item.formID !== selectedUnsortedItem.formID);
			dispatch(replaceUnsortedData(newUnsortedData));

		}

		dispatch(closeUnsortedArchive());
		dispatch(closeUnsortedSlideUpAction());
		dispatch(closeUnsortedDataAction());
		dispatch(replacePopupMsg({ message: `Data archived!`, success: true }));
		dispatch(triggerPopupMsgClear());

	}

	const handleRenameItem = async () => {
		let stationInfo = null
		let docsInfo = null
		let newUnsortedData = null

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

			await updateStations(selectedUnsortedItem.projectID);
			stationInfo = await getProjectStations(selectedUnsortedItem.projectID);
			stationInfo = stationInfo.find(station => station.stationID === selectedUnsortedItem.stationID);
			dispatch(replaceSelectedUnsortedItem(stationInfo));


		
			newUnsortedData = unsortedData.map(item => {
				if(item.stationID) {
					return item.stationID === stationInfo.stationID ? stationInfo : item
				}
			});
			dispatch(replaceUnsortedData(newUnsortedData));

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

			await getProjectDocs(selectedUnsortedItem.projectID);
			docsInfo = await getProjectDocs(selectedUnsortedItem.projectID);
			docsInfo = docsInfo.find(doc => doc.formID === selectedUnsortedItem.formID);
			dispatch(replaceSelectedUnsortedItem(docsInfo));
			
			newUnsortedData = unsortedData.map(item => {
				if(item.formID) {
					return item.formID === docsInfo.formID ? docsInfo : item
				}
			});
			dispatch(replaceUnsortedData(newUnsortedData));

		}

		dispatch(replaceNewUnsortedName(''));
		dispatch(closeUnsortedRename());
		dispatch(closeUnsortedSlideUpAction());
		dispatch(replacePopupMsg({ message: `Name saved!`, success: true }));
		dispatch(triggerPopupMsgClear());
		setShowMainNav(true);
		
	}


	return {
		showSelectorTab, setShowSelectorTab,
		deletingSelectedItems, setDeletingSelectedItems,




		handleToggleMoveDropdown,
		handleRenameItem,
		handleSetUnsortedRename,
		handleArchive,
		handleMove,
		handleToggleBlueFrame,
		handleMultiSelect,
		handleMultiItemMove,
	}
}

export default useUnsortedHelpers;