import { useEffect, useState } from "react";
import Config from "../../../../../Config";
import { useUniversalState } from "../../../../../Context";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useDispatch } from "react-redux";
import { replacePopupMsg, triggerPopupMsgClear } from "../../../../../slices/globalValuesSlice";
import { useGlobalState } from "../../../../Context";
import { replaceUnsortedData } from "../../../../slices/projectRenderSlice";
import { archiveProjectController, deleteProjectController } from "../../../../LocalData/controllers/projectController";
import { deleteProjectStationsController, deleteStationController, getAllArchivedItemsController, restoreStationController } from "../../../../../ecosnap/LocalData/controllers/stationController";
import { deleteImageController, restoreImageController } from "../../../../../ecosnap/LocalData/controllers/imageController";
import { archiveFormController, deleteAllFormsController, deleteFormController, getAllDocsArchivedItemsController } from "../../../../../ecodocs/LocalData/controllers/formControllers";



const useArchiveHelpers = ({useCatalogHelpers, useProjectHelpers}) => {

  // CONTEXT VALUES

  const {
    projects,
    handleDeleteAssociatedRequests,
    updateStations,
  } = useUniversalState();
  
  const {
    getProjectStations,
  } = useGlobalState();

  const {
    fillProjects,
  } = useCatalogHelpers;

  const {
    unsortedData, 
    handleGetUnsortedData,
    returnUnsorted,
  } =  useProjectHelpers;
      
      
  const dispatch = useDispatch();
      
  // STATE VALUES

  const [showProjectOptions, setShowProjectOptions] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [restoringProject, setRestoringProject] = useState(false);
  const [deletingProject, setDeletingProject] = useState(false);
  const [snapItems, setSnapItems] = useState({});
  const [docItems, setDocItems] = useState({});
  const [archiveState, setArchiveState] = useState("ecoSphere");
  const [showDropdown, setShowDropdown] = useState(false);
  const [selectedSnapItem, setSelectedSnapItem] = useState(null);
  const [selectedDocItem, setSelectedDocItem] = useState(null);
  const [restoringDocItem, setRestoringDocItem] = useState(false);
  const [deletingDocItem, setDeletingDocItem] = useState(false);
  const [deletingAllDocItems, setDeletingAllDocItems] = useState(false);
  const [showSnapOptions, setShowSnapOptions] = useState(false);
  const [showDocOptions, setShowDocOptions] = useState(false);
  const [deletingSnapItem, setDeletingSnapItem] = useState(false);
  const [restoringSnapItem, setRestoringSnapItem] = useState(false);
  const [showImagePreview, setShowImagePreview] = useState(false);
  const [showDocPreview, setShowDocPreview] = useState(false);
      
  
      
      
  // REFS
      
      
      
      
  // CONSTANTS

  const dirs = [
    { label: 'North', value: 'N' },
    { label: 'Northeast', value: 'NE' },
    { label: 'East', value: 'E' },
    { label: 'Southeast', value: 'SE' },
    { label: 'South', value: 'S' },
    { label: 'Southwest', value: 'SW' },
    { label: 'West', value: 'W' },
    { label: 'Northwest', value: 'NW' },
  ];
      
      
      
      
      
  // ANIMATIONs
      
      
      
      
      
  // useEffects
  useEffect(() => {
    handleFillList(archiveState);
  }, []);
      
      
  // FUNCTIONS
      
      
      
  // HANDLERS

  const handleRestoreProject = async () => {
    // const data = await fetch(`${Config.ECOSPHERE_SERVER}/api/project/archive`, {
    //   method: 'POST',
    //   headers: {
    //     Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
    //     'Content-Type': 'application/json',
    //   },
    //   body: JSON.stringify({
    //     projectID: selectedProject.projectID,
    //     status: false,
    //   }),
    // });
    await archiveProjectController({
      projectID: selectedProject.projectID,
      status: false,
    })
    // if (data.ok) {
      await fillProjects()
      setRestoringProject(false);
      setShowProjectOptions(false);
      dispatch(replacePopupMsg({ message: `${selectedProject.projectName} has been restored!`, success: true }));
      dispatch(triggerPopupMsgClear());
    // } else {
    //   dispatch(replacePopupMsg({ message: `Failed to restore ${selectedProject.projectName}.`, success: false }));
    //   dispatch(triggerPopupMsgClear());
    // }
  }


  const handleDeleteProject = async () => {
    await deleteProjectController({
      projectID: selectedProject.projectID,
    })
    // const data = await fetch(`${Config.ECOSPHERE_SERVER}/api/project`, {
    //   method: 'Delete',
    //   headers: {
    //     Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
    //     'Content-Type': 'application/json',
    //   },
    //   body: JSON.stringify({
    //     projectID: selectedProject.projectID,
    //   }),
    // });
    if (data.ok) {

      // await fetch(`${Config.ECOSNAP_SERVER}/api/station/delete-project`, {
      //   method: 'Delete',
      //   headers: {
      //     Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
      //     'Content-Type': 'application/json',
      //   },
      //   body: JSON.stringify({
      //     projectID: selectedProject.projectID,
      //   }),
      // });
      await deleteProjectStationsController({
        projectID: selectedProject.projectID,
      })
      await handleDeleteAssociatedRequests(selectedProject.projectID);
      await fillProjects()
      setDeletingProject(false);
      setShowProjectOptions(false);
      dispatch(replacePopupMsg({ message: `${selectedProject.projectName} has been deleted!`, success: true }));
      dispatch(triggerPopupMsgClear());
    } else {
      dispatch(replacePopupMsg({ message: `Failed to delete ${selectedProject.projectName}.`, success: false }));
      dispatch(triggerPopupMsgClear());
    }
  }



  const handleRestoreSnapItem = async () => {
    let data
    if (selectedSnapItem.type === "Individual Photo") {
      // data = await fetch(`${Config.ECOSNAP_SERVER}/api/image/restore`, {
      //   method: 'POST',
      //   headers: {
      //     Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
      //     'Content-Type': 'application/json',
      //   },
      //   body: JSON.stringify(selectedSnapItem),
      // });
      await restoreImageController(selectedSnapItem)
    }
    if (selectedSnapItem.type === "Photo Station") {
      // data = await fetch(`${Config.ECOSNAP_SERVER}/api/station/restore`, {
      //   method: 'POST',
      //   headers: {
      //     Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
      //     'Content-Type': 'application/json',
      //   },
      //   body: JSON.stringify({
      //     stationID: selectedSnapItem.stationID,
      //   }),
      // });
      await restoreStationController({
        stationID: selectedSnapItem.stationID,
      })
    }
    // if (data.ok) {
      await handleDeleteAssociatedRequests(selectedSnapItem.stationID);
      await handleGetSnapInfo()
      const projectID = returnUnsorted().projectID
      await handleGetUnsortedData(projectID)
      setRestoringSnapItem(false);
      setShowSnapOptions(false);
      dispatch(replacePopupMsg({ message: `${selectedSnapItem.type} has been restored!`, success: true }));
      dispatch(triggerPopupMsgClear());
    // } else {
    //   dispatch(replacePopupMsg({ message: `Failed to restore ${selectedSnapItem.type}.`, success: false }));
    //   dispatch(triggerPopupMsgClear());
    // }
  }


  const handleDeleteSnapItem = async () => {
    let data
    if (selectedSnapItem.type === "Individual Photo") {
      // data = await fetch(`${Config.ECOSNAP_SERVER}/api/image/delete`, {
      //   method: 'POST',
      //   headers: {
      //     Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
      //     'Content-Type': 'application/json',
      //   },
      //   body: JSON.stringify({...selectedSnapItem, deleteAWS: true}),
      // });
      await deleteImageController({
        ...selectedSnapItem,
        deleteAWS: true,
      })
    }
    if (selectedSnapItem.type === "Photo Station") {
      // data = await fetch(`${Config.ECOSNAP_SERVER}/api/station/delete`, {
      //   method: 'POST',
      //   headers: {
      //     Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
      //     'Content-Type': 'application/json',
      //   },
      //   body: JSON.stringify({
      //     stationID: selectedSnapItem.stationID,
      //   }),
      // });
      await deleteStationController({
        stationID: selectedSnapItem.stationID,
      })
    }
    if (data.ok) {
      await handleGetSnapInfo()
      setDeletingSnapItem(false);
      setShowSnapOptions(false);
      dispatch(replacePopupMsg({ message: `${selectedSnapItem.type} has been deleted`, success: true }));
      dispatch(triggerPopupMsgClear());
    } else {
      dispatch(replacePopupMsg({ message: `Failed to delete ${selectedSnapItem.type}`, success: false }));
      dispatch(triggerPopupMsgClear());
    }
  }

  const handleGetSnapInfo = async () => {
    const projectIDs = projects.filter(project => project.archived !== true).map((project) => project.projectID);  

    // const data = await fetch(`${Config.ECOSNAP_SERVER}/api/station/get-archived-items`, {
    //   method: 'POST',
    //   headers: {
    //     Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
    //     'Content-Type': 'application/json',
    //   },
    //   body: JSON.stringify({
    //     projects: projectIDs,
    //   }),
    // });
    // const newSnapItems = await data.json();
    const newSnapItems = await getAllArchivedItemsController({
      projects: projectIDs,
    })
    setSnapItems(newSnapItems);
  }

  const handleGetDocsInfo = async () => {
    const projectIDs = projects.filter(project => project.archived !== true).map((project) => project.projectID);
    // const data = await fetch(`${Config.ECODOCS_SERVER}/api/forms/get-archived`, {
    //   method: 'POST',
    //   headers: {
    //     Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
    //     'Content-Type': 'application/json',
    //   },
    //   body: JSON.stringify({
    //     projectIDs: projectIDs,
    //   }),
    // });
    // const newDocItems = await data.json();
    const newDocItems = await getAllDocsArchivedItemsController({
      projectIDs: projectIDs,
    })
    setDocItems(newDocItems);
  }

  const handleRestoreDocItem = async () => {
    // const data = await fetch(`${Config.ECODOCS_SERVER}/api/forms/archive`, {
    //   method: 'POST',
    //   headers: {
    //     Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
    //     'Content-Type': 'application/json',
    //   },
    //   body: JSON.stringify({
    //     formID: selectedDocItem.formID,
    //     status: false,
    //   }),
    // });
    await archiveFormController({
      formID: selectedDocItem.formID,
      status: false,
    })

    if (data.ok) {
      await handleGetDocsInfo()
      const projectID = returnUnsorted().projectID
      await handleGetUnsortedData(projectID)
      setRestoringDocItem(false);
      setShowDocOptions(false);
      dispatch(replacePopupMsg({ message: `${selectedDocItem.formName} has been restored!`, success: true }));
      dispatch(triggerPopupMsgClear());
    } else {
      dispatch(replacePopupMsg({ message: `Failed to restore ${selectedDocItem.formName}`, success: false }));
      dispatch(triggerPopupMsgClear());
    }
  }

  const handleDeleteAllDocItems = async () => {
    const projectIDs = projects.filter(project => project.archived !== true).map((project) => project.projectID);

    // const data = await fetch(`${Config.ECODOCS_SERVER}/api/forms/delete-all`, {
    //   method: 'POST',
    //   headers: {
    //     Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
    //     'Content-Type': 'application/json',
    //   },
    //   body: JSON.stringify({
    //     projectID: projectIDs,
    //   }),
    // });
    await deleteAllFormsController({
      projectID: projectIDs,
    })

    if (data.ok) {
      await handleDeleteAssociatedRequests(selectedDocItem.formID);
      await handleGetDocsInfo()
      setDeletingAllDocItems(false);
      setShowDocOptions(false);
      dispatch(replacePopupMsg({ message: `Forms cleared.`, success: true }));
      dispatch(triggerPopupMsgClear());
    } else {
      dispatch(replacePopupMsg({ message: `Failed to delete forms.`, success: false }));
      dispatch(triggerPopupMsgClear());
    }
  }

  const handleDeleteDocItem = async () => {
    // const data = await fetch(`${Config.ECODOCS_SERVER}/api/forms/delete`, {
    //   method: 'POST',
    //   headers: {
    //     Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
    //     'Content-Type': 'application/json',
    //   },
    //   body: JSON.stringify({
    //     formID: selectedDocItem.formID,
    //   }),
    // });
    await deleteFormController({
      formID: selectedDocItem.formID,
    })

    if (data.ok) {
      await handleDeleteAssociatedRequests(selectedDocItem.formID);
      await handleGetDocsInfo()
      setDeletingDocItem(false);
      setShowDocOptions(false);
      dispatch(replacePopupMsg({ message: `${selectedDocItem.formName} has been deleted`, success: true }));
      dispatch(triggerPopupMsgClear());
    } else {
      dispatch(replacePopupMsg({ message: `Failed to delete ${selectedDocItem.formName}.`, success: false }));
      dispatch(triggerPopupMsgClear());
    }
  }

  const handleFillList = async (app) => {
    if (app === 'ecoSphere') {
      await fillProjects()
      setArchiveState("ecoSphere");
    } 
    if (app === 'ecoSnap') {
      await handleGetSnapInfo()
      setArchiveState("ecoSnap");
    }
    if (app === 'ecoDocs') {
      await handleGetDocsInfo()
      setArchiveState("ecoDocs");
    }
  }




      
      
  return {
    showProjectOptions, setShowProjectOptions,
    selectedProject, setSelectedProject,
    restoringProject, setRestoringProject,
    deletingProject, setDeletingProject,
    snapItems, setSnapItems,
    archiveState, setArchiveState,
    showDropdown, setShowDropdown,
    selectedSnapItem, setSelectedSnapItem,
    showSnapOptions, setShowSnapOptions,
    deletingSnapItem, setDeletingSnapItem,
    restoringSnapItem, setRestoringSnapItem,
    showImagePreview, setShowImagePreview,
    docItems, setDocItems,
    selectedDocItem, setSelectedDocItem,
    restoringDocItem, setRestoringDocItem,
    deletingDocItem, setDeletingDocItem,
    deletingAllDocItems, setDeletingAllDocItems,
    showDocOptions, setShowDocOptions,
    showDocPreview, setShowDocPreview,



    dirs,



    handleRestoreProject,
    handleDeleteProject,
    handleRestoreSnapItem,
    handleDeleteSnapItem,
    handleFillList,
    handleDeleteDocItem,
    handleRestoreDocItem,
    handleDeleteAllDocItems,

  }
}
      
  export default useArchiveHelpers;