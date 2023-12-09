import { Button, ScrollView, Text, TextInput, TouchableOpacity, View, StyleSheet } from "react-native";
import { handleDeleteAA, handleDeleteProject, handleDeleteStation } from "../helpers/projectHandlers";
import { useGlobalState } from "../Context";
import { fillProjects } from "../helpers/catalogHelpers";
import { editAA, editProject, favoriteAA, favoriteProject, favoriteStation, moveProject } from "../helpers/fetchHelpers";
import { gridArea } from "../../layoutHelpers";
import { useEffect, useState } from "react";
import { useUniversalState } from "../../Context";

import EcoCloseX from '../assets/icons/EcoCloseX.svg';

const Modal = ({ app = "ecosphere" }) => { 
    const { getOrgFolders, filteredAAs, filteredStations, setFiltered, orgCode, projectAAs, projectStations, setProjects, getProjectAAs, getProjectStations, setOrgCode, setOrgs, setLicense, orgs, deviceHeight, deviceWidth, projects, modalProjectID, setModalProjectID, isModalVisible, setIsModalVisible, folders} = useGlobalState()
    const {setProjectID, setLogo} = useUniversalState()
    const {userEmail} = useUniversalState()
   
    const [deleting, setDeleting] = useState(false)
    const [editing, setEditing] = useState(false)
    const [moving, setMoving] = useState(false)
    const [newName, setNewName] = useState("")
    const [selectedFolder, setSelectedFolder] = useState("")
    useEffect(() => {
      getOrgFolders(orgCode)
    }, [])

  if (!isModalVisible) return null;


  const handleCloseModal = () => {
    setIsModalVisible(false);
    setModalProjectID("")
  };

  const handleSelectedProject = async (modalProjectID) => {
    // setProjectID(modalProjectID)
    // await getProjectAAs(modalProjectID)
    // await getProjectStations(modalProjectID)
    // // await getProjectDocs(projectID)
    handleCloseModal()
  }

  const handleMove = async () => {
    await moveProject(modalProjectID, selectedFolder)
    await fillProjects(setLogo, setProjects, setFiltered, setProjectID, orgCode, handleSelectedProject, userEmail, setOrgCode, setOrgs, setLicense, orgs, false)
  }


  const handleFavoriteProject = async () => {
    switch (app) {
      case "ecosphere":
        await favoriteProject(setLogo, modalProjectID, !projects.filter(proj => proj.projectID === modalProjectID)[0].favorite)
        await fillProjects(setLogo, setProjects, setFiltered, setProjectID, orgCode, handleSelectedProject, userEmail, setOrgCode, setOrgs, setLicense, orgs, false)
        break;
      case "ecoscan":
        await favoriteAA(modalProjectID, !projectAAs.filter(proj => proj.aaID === modalProjectID)[0].favorite)
        await getProjectAAs(modalProjectID)
        break;
        case 'ecosnap':
          await favoriteStation(modalProjectID, !projectStations.filter(proj => proj.stationID === modalProjectID)[0].favorite)
          await getProjectStations(modalProjectID)
          break;
    }
  }

  const handleSubmit = async () => {
    switch (app) {
      case "ecosphere":
        newProj = projects.filter(proj => proj.projectID === modalProjectID)[0]
        newProj.projectName = newName
        await editProject(modalProjectID, newProj)
        await fillProjects(setLogo, setProjects, setFiltered, setProjectID, orgCode, handleSelectedProject, userEmail, setOrgCode, setOrgs, setLicense, orgs, false)
        break;
      case "ecoscan":
        await editAA(modalProjectID, newName)
        await getProjectAAs(modalProjectID)
        break;
        case 'ecosnap':
          await editStation(modalProjectID, newName)
          await getProjectStations(modalProjectID)
          break;
    }
  }

  const handleDelete = async() => {
    let idx = 0
    setDeleting(false)
    switch (app) {
      case 'ecosphere':
        await handleDeleteProject(modalProjectID, projectAAs, projectStations, setProjects, setFiltered, orgCode, handleSelectedProject)
        break;
      case 'ecoscan':
        let index = 0
        filteredAAs.forEach((proj, i) => {
          if (proj.aaID === modalProjectID) index = i
        })
        await handleDeleteAA(index, false, projectAAs, modalProjectID, getProjectAAs)
        break;
      case 'ecosnap':
        let idx = 0
        filteredStations.forEach((proj, i) => {
          if (proj.stationID === modalProjectID) idx = i
        })
        await handleDeleteStation(idx, false, projectStations, modalProjectID, getProjectStations)
        break;
    }

  }

  const names = {
    "ecosphere": "Project",
    "ecoscan": "AA",
    "ecosnap": "Station"
  }
  
    return (
      <View style={{...styles.modalStyle, ...gridArea(844, 9, [547, 0, 844, 9])}}>
        {!deleting 
          ? <>
            {!editing 
              ? <>
                {!moving ?
                 <><View className='options-modal-item'>
                    <TouchableOpacity onPress={() => handleCloseModal()}>
                      <EcoCloseX />
                    </TouchableOpacity>
                  </View>
                  
                  <Button title={`Favorite ${names[app]}`} onPress={() => handleFavoriteProject()} />
                  <Button title={`Rename ${names[app]}`} onPress={() => {setEditing(true); setNewName(projects.filter(proj => proj.projectID === modalProjectID)[0].projectName)}} />
                  {/* <View className='options-modal-item'>
                    <View>Delete Project</View>
                    <View><FaTrashAlt size={20} onClick={() => handleDeleteProject(projectID, projectAAs, projectStations, setProjects, setFiltered, orgCode, handleSelectedProject)}/></View>
                  </View> */}
                  {app === "ecosphere" ? <Button title={`Move ${names[app]}`} onPress={() => {setMoving(true)}} /> : null}
                  <Button title={`Delete ${names[app]}`} onPress={() => {setDeleting(true)}} /></>
                  : <View style={{...styles.modalStyle}}>
                    <Button title="Back" onPress={() => {setMoving(false); setSelectedFolder("")}} />
                    <ScrollView>
                      {folders.map((folder, idx) => {
                        return (
                          <Button title={selectedFolder === folder || (projects.filter(project => project.projectID === modalProjectID)[0].folder === folder & !selectedFolder.length) ? `${folder} (selected)` : folder} onPress={() => setSelectedFolder(folder)} key={idx} />
                        )
                      })}
                    </ScrollView>
                    <Button title="Cancel" onPress={() => {setMoving(false); setSelectedFolder("")}} />
                    <Button title="Move" onPress={() => {handleMove()}} />
                  </View>
                }
              </>
            : <View style={{...styles.modalStyle}}>
              <TextInput placeholder="New Name" style={{borderWidth: 1}} value={newName} onChangeText={setNewName} />
              <Button title="Cancel" onPress={() => setEditing(false)} />
              <Button title="Submit" onPress={async () => await handleSubmit()} />
            </View>}
          </>
          : <View style={{...gridArea(40, 9, [15, 1, 25, 8]), backgroundColor: '#37393d', zIndex: 2}}>
            <Text>Delete {names[app]}</Text>
            <Text>Are you sure you want to delete {projects.filter(proj => proj.projectID === modalProjectID)[0].projectName}</Text>
            <Button title="Delete" onPress={async () => {await handleDelete()}}/>
            <Button title="Cancel" onPress={() => setDeleting(false)}/>
          </View>}
      </View>
    );
};

const styles = StyleSheet.create({

  modalStyle: {
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: '#1e1e1e',
    borderRadius: 6,
    padding: 10,
    boxShadow: '0px 7px 15px rgba(0, 0, 0, 0.3)',
    zIndex: 9999999999
  }

});

export default Modal