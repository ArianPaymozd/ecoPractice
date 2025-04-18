import { useEffect, useState } from "react";
import { useUniversalState } from "../../../../../Context";
import { useDispatch } from "react-redux";
import { useGlobalState } from "../../../../Context";
import { replaceAppState, replacePopupMsg, triggerPopupMsgClear } from "../../../../../slices/globalValuesSlice";
import { openSelectorMode, closeSelectorMode, replaceUnsortedMoveData, closeUnsortedSelectBlueFrame, openUnsortedSelectBlueFrame, closeUnsortedDataAction, closeUnsortedArchive, replaceUnsortedData, replaceSelectedUnsortedItem, openMoveUnsortedDataAction, replaceNewUnsortedName, closeMoveUnsortedDataAction, closeUnsortedRename, closeUnsortedSlideUpAction, closeUnsorted,} from "../../../../slices/projectRenderSlice";
import Config from "../../../../../Config";
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
	deleteStation,
} from '../../../../helpers/fetchHelpers';
import { replaceDocID, replaceDocUserState, replaceProjectID, replaceStationID } from "../../../../../slices/globalDataSlice";
import { assignUnsortedStationController, renameStationController } from "../../../../../ecosnap/LocalData/controllers/stationController";
import { archiveFormController, moveFormController, updateFormAttributeController } from "../../../../../ecodocs/LocalData/controllers/formControllers";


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
		selectorMode, 


		returnUnsorted,
		handleGetUnsortedData,



	} = useProjectHelpers;
	
	const dispatch = useDispatch();

	// STATE VALUES

	const [deletingSelectedItems, setDeletingSelectedItems] = useState(false);




	// useEffects
  // useEffect(() => {
  //   const project = returnUnsorted();
  //   handleGetUnsortedData(project.projectID);

  // }, []);




	//FUNCTIONS




	// HANDLERS
	const handleToggleMoveDropdown = (status) => {
		if (status) {
			dispatch(openMoveUnsortedDataAction());
		} else {
			dispatch(closeMoveUnsortedDataAction());
		}
		setShowMainNav(!status);
	}

	const handleMultiSelect = (data) => {
		let newSelectedItems = [...unsortedMoveData];

		if (data.stationID) {
			if (unsortedMoveData.some((item) => item.stationID === data.stationID)) {
				newSelectedItems = unsortedMoveData.filter((item) => item.stationID !== data.stationID);
			} else {
				const station = unsortedData.find((station) => station.stationID === data.stationID);
				newSelectedItems = [...unsortedMoveData, station];
			}
		} 

		if (data.formID) {
			if (unsortedMoveData.some((item) => item.formID === data.formID)) {
				newSelectedItems = unsortedMoveData.filter((item) => item.formID !== data.formID);
			} else {
				const doc = unsortedData.find((doc) => doc.formID === data.formID);
				newSelectedItems = [...unsortedMoveData, doc];
			}
		}

		dispatch(replaceUnsortedMoveData(newSelectedItems));
	}

	const handleMultiItemMove = async (projectName) => {

		const projectInfo = projects.find((project) => project.projectName === projectName);
		let updatedData = unsortedData

		for (const item of unsortedMoveData) {

			if (item.stationID) {
				// await fetch(`${Config.ECOSNAP_SERVER}/api/station/assign`, {
				// 	method: 'POST',
				// 	headers: {
				// 		'Content-Type': 'application/json',
				// 		Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
				// 	},
				// 	body: JSON.stringify({
				// 		stationID: item.stationID,
				// 		projectID: projectInfo.projectID,
				// 		projectName: projectInfo.projectName,
				// 	}),
				// });
				await assignUnsortedStationController({
					stationID: item.stationID,
					projectID: projectInfo.projectID,
					projectName: projectInfo.projectName,
				})
	
				updatedData = updatedData.filter(data => data.stationID !== item.stationID);
					
			}
	
			if (item.formID) {
			// 	await fetch(`${Config.ECODOCS_SERVER}/api/forms/move`, {
			// 		method: 'POST',
			// 		headers: {
			// 			'Content-Type': 'application/json',
			// 			Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
			// 		},
			// 		body: JSON.stringify({
			// 			formID: item.formID,
			// 			projectID: projectInfo.projectID,
			// 		}),
			// 	});
				await moveFormController({
					formID: item.formID,
					projectID: projectInfo.projectID,
					projectName: projectInfo.projectName,
				})

				updatedData = updatedData.filter(data => data.formID !== item.formID);
					
			}
			await updateStations(projectInfo.projectID);
			await getProjectDocs(projectInfo.projectID);
		}

		dispatch(replaceUnsortedData(updatedData));
		dispatch(closeMoveUnsortedDataAction());
		dispatch(closeSelectorMode());
		dispatch(replaceUnsortedMoveData([]));
		dispatch(replacePopupMsg({ message: `Data moved!`, success: true }));
		dispatch(triggerPopupMsgClear());

	}

	const handleMove = async (projectName) => {

		const projectInfo = projects.find((project) => project.projectName === projectName);
		const updatedData = unsortedData.filter(data => data !== selectedUnsortedItem);

		if (selectedUnsortedItem.stationID) {
			
			// await fetch(`${Config.ECOSNAP_SERVER}/api/station/assign`, {
			// 	method: 'POST',
			// 	headers: {
			// 		'Content-Type': 'application/json',
			// 		Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
			// 	},
			// 	body: JSON.stringify({
			// 		stationID: selectedUnsortedItem.stationID,
			// 		projectID: projectInfo.projectID,
			// 		projectName: projectInfo.projectName,
			// 	}),
			// });
			await assignUnsortedStationController({
				stationID: selectedUnsortedItem.stationID,
				projectID: projectInfo.projectID,
				projectName: projectInfo.projectName,
			})

			await updateStations(projectInfo.projectID);

		}

		if (selectedUnsortedItem.formID) {
			// await fetch(`${Config.ECODOCS_SERVER}/api/forms/move`, {
			// 	method: 'POST',
			// 	headers: {
			// 		'Content-Type': 'application/json',
			// 		Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
			// 	},
			// 	body: JSON.stringify({
			// 		formID: selectedUnsortedItem.formID,
			// 		projectID: projectInfo.projectID,
			// 		projectName: projectInfo.projectName,
			// 	}),
			// });

			await moveFormController({
				formID: selectedUnsortedItem.formID,
				projectID: projectInfo.projectID,
				projectName: projectInfo.projectName,
			})
			await getProjectDocs(projectInfo.projectID);

		}

		dispatch(closeMoveUnsortedDataAction());
		dispatch(closeUnsortedDataAction());
		dispatch(replaceUnsortedData(updatedData));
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
		let updatedData = unsortedData
      
		if (selectorMode) {
			for (const item of unsortedMoveData) {
				if (item.stationID) {
					await deleteStation(item.stationID);

					updatedData = updatedData.filter(data => data.stationID !== item.stationID);
					
				} 
				if (item.formID) {
					// await fetch(`${Config.ECODOCS_SERVER}/api/forms/archive`, {
					// 	method: 'POST',
					// 	headers: {
					// 		Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
					// 		'Content-Type': 'application/json',
					// 	},
					// 	body: JSON.stringify({
					// 		formID: item.formID,
					// 		status: true,
					// 	}),
					// })
					await archiveFormController({
						formID: item.formID,
						status: true,
					})
					updatedData = updatedData.filter(data => data.formID !== item.formID);
				}
			}
			await getProjectDocs(unsortedMoveData[0]);
			await updateStations(unsortedMoveData[0].projectID);
			await getProjectStations(unsortedMoveData[0].projectID);
			dispatch(replaceUnsortedData(updatedData));
		
		} else {
				if (selectedUnsortedItem.stationID) {
					await deleteStation(selectedUnsortedItem.stationID);
					await updateStations(selectedUnsortedItem.projectID);
					await getProjectStations(selectedUnsortedItem.projectID);
					//stationInfo = stationInfo.find(station => station.stationID === selectedUnsortedItem.stationID);
					dispatch(replaceSelectedUnsortedItem(null));
				
					
					newUnsortedData = unsortedData.filter(item => item.stationID !== selectedUnsortedItem.stationID);
					dispatch(replaceUnsortedData(newUnsortedData));
		
				} 
		
				if (selectedUnsortedItem.formID) {
					// await fetch(`${Config.ECODOCS_SERVER}/api/forms/archive`, {
					// 	method: 'POST',
					// 	headers: {
					// 		Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
					// 		'Content-Type': 'application/json',
					// 	},
					// 	body: JSON.stringify({
					// 		formID: selectedUnsortedItem.formID,
					// 		status: true,
					// 	}),
					// })
					await archiveFormController({
						formID: selectedUnsortedItem.formID,
						status: true,
					})
					await getProjectDocs(selectedUnsortedItem.projectID);
					await getProjectDocs(selectedUnsortedItem.projectID);
					//docsInfo = docsInfo.find(doc => doc.formID === selectedUnsortedItem.formID);
					dispatch(replaceSelectedUnsortedItem(null));
					
					newUnsortedData = unsortedData.filter(item => item.formID !== selectedUnsortedItem.formID);
					dispatch(replaceUnsortedData(newUnsortedData));
		
				}
			}

	

		dispatch(closeUnsortedArchive());
		dispatch(closeSelectorMode());	
		dispatch(replaceUnsortedMoveData([]));
		dispatch(closeUnsortedSlideUpAction());
		dispatch(closeUnsortedDataAction());
		setShowMainNav(true);
		dispatch(replacePopupMsg({ message: `Data archived!`, success: true }));
		dispatch(triggerPopupMsgClear());

	}

	const handleRenameItem = async () => {
		let stationInfo = null
		let docsInfo = null
		let newUnsortedData = null

		if (selectedUnsortedItem.stationID) {
			// await fetch(`${Config.ECOSNAP_SERVER}/api/station/rename`, {
			// 	method: 'POST',
			// 	headers: {
			// 		'Content-Type': 'application/json',
			// 		Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
			// 	},
			// 	body: JSON.stringify({
			// 		stationID: selectedUnsortedItem.stationID,
			// 		newName: newUnsortedName,
			// 	}),
			// });
			await renameStationController({
				stationID: selectedUnsortedItem.stationID,
				newName: newUnsortedName,
			})

			await updateStations(selectedUnsortedItem.projectID);
			stationInfo = await getProjectStations(selectedUnsortedItem.projectID);
			stationInfo = stationInfo.find(station => station.stationID === selectedUnsortedItem.stationID);
			dispatch(replaceSelectedUnsortedItem(stationInfo));


		
			newUnsortedData = unsortedData.map(item => {
				if(item.stationID) {
					return item.stationID === stationInfo.stationID ? stationInfo : item
				} else {
					return item
				}
			});
			
			dispatch(replaceUnsortedData(newUnsortedData));

		}
		if (selectedUnsortedItem.formID) {
			// await fetch(`${Config.ECODOCS_SERVER}/api/forms/update`, {
			// 	method: 'POST',
			// 	headers: {
			// 		'Content-Type': 'application/json',
			// 		Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
			// 	},
			// 	body: JSON.stringify(
			// 		{
			// 			formID: selectedUnsortedItem.formID,
			// 			key: "formName",
			// 			value: newUnsortedName
			// 		}
			// 	),
			// });
			await updateFormAttributeController({
				formID: selectedUnsortedItem.formID,
				key: "formName",
				value: newUnsortedName,
			})

			await getProjectDocs(selectedUnsortedItem.projectID);
			docsInfo = await getProjectDocs(selectedUnsortedItem.projectID);
			docsInfo = docsInfo.find(doc => doc.formID === selectedUnsortedItem.formID);
			dispatch(replaceSelectedUnsortedItem(docsInfo));
			
			newUnsortedData = unsortedData.map(item => {
				if(item.formID) {
						return item.formID === docsInfo.formID ? docsInfo : item
				} else {
						return item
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

	const handleEditAsset = async () => {
			setShowMainNav(true);
			dispatch(replaceProjectID(selectedUnsortedItem.projectID));
			dispatch(closeUnsortedSlideUpAction());
			dispatch(closeUnsortedDataAction());
			dispatch(closeUnsortedSelectBlueFrame());
			dispatch(closeSelectorMode());
			dispatch(closeUnsorted());
		if (selectedUnsortedItem.stationID) {
			dispatch(replaceStationID(selectedUnsortedItem.stationID));
			dispatch(replaceAppState(1));
		} else {
			dispatch(replaceDocID(selectedUnsortedItem.formID)); 
			dispatch(replaceDocUserState("creator")); 
			dispatch(replaceAppState(2))
		}
	}


	return {
		deletingSelectedItems, setDeletingSelectedItems,




		handleToggleMoveDropdown,
		handleRenameItem,
		handleSetUnsortedRename,
		handleArchive,
		handleMove,
		handleMultiSelect,
		handleMultiItemMove,
		handleEditAsset,
	}
}

export default useUnsortedHelpers;