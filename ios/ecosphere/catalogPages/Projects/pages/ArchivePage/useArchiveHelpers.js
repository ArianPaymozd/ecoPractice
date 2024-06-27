import { useState } from "react";
import Config from "../../../../../Config";
import { useUniversalState } from "../../../../../Context";



const useArchiveHelpers = () => {

  // CONTEXT VALUES

  const {
    setPopupMsgState,
    setClearPopupState,
  } = useUniversalState();
      
      
      
      
  // STATE VALUES

  const [showProjectOptions, setShowProjectOptions] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [restoringProject, setRestoringProject] = useState(false);
  const [deletingProject, setDeletingProject] = useState(false);
      
  
      
      
  // REFS
      
      
      
      
  // CONSTANTS
      
      
      
      
      
  // ANIMATIONs
      
      
      
      
      
  // useEffects
      
      
      
      
  // FUNCTIONS
        
      
      
      
      
  // HANDLERS

  const handleRestoreProject = async () => {
    const data = await fetch(`${Config.ECOSPHERE_SERVER}/api/project/archive`, {
      method: 'POST',
      headers: {
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        projectID: selectedProject.projectID,
        status: false,
      }),
    });
    if (data.ok) {
      setPopupMsgState({ message: `${selectedProject.projectName} has been restored`, success: true });
      setClearPopupState(true);
    } else {
      setPopupMsgState({ message: `Failed to restore${selectedProject.projectName}`, success: false });
      setClearPopupState(true);
    }
  }




      
      
  return {
    showProjectOptions, setShowProjectOptions,
    selectedProject, setSelectedProject,
    restoringProject, setRestoringProject,
    deletingProject, setDeletingProject,



    handleRestoreProject,
  }
}
      
  export default useArchiveHelpers;