import {
    FaGripVertical, FaBell, FaCog, 
    FaUsers, FaEllipsisV, FaPlusSquare,
    FaLeaf, FaChevronRight, FaPencilAlt,
    FaTrashAlt
  } from 'react-icons/fa';
import { BsFillXSquareFill } from 'react-icons/bs';
import { useEffect, useState } from 'react';
import { useGlobalState } from '../Context';
import { handleDeleteAA, handleDeleteProject, handleDeleteStation, redirect } from '../helpers/projectHandlers';
import { Button, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { editProject, favoriteProject } from '../helpers/fetchHelpers';
import { fillProjects } from '../helpers/catalogHelpers';

const Modal = ({ visible, position, onClose, projectID, setEditing, editing, favorite }) => {
    const {setFiltered, orgCode, projectAAs, projectStations, setProjects, setProjectID, getProjectAAs, getProjectStations, userEmail, setOrgCode, setOrgs, setLicense, orgs} = useGlobalState()
    if (!visible) return null;

  
    const modalStyle = {
      display: 'flex',
      flexDirection: 'column',
      position: 'absolute',
      top: position.top,
      right: position.right + 10,
      height: "auto",
      width: "auto",
      backgroundColor: '#37393d',
      borderRadius: 6,
      padding: 10,
      boxShadow: '0px 7px 15px rgba(0, 0, 0, 0.3)',
      zIndex: 2
    };

  const handleSelectedProject = async (projectID) => {
    setProjectID(projectID)
    await getProjectAAs(projectID)
    await getProjectStations(projectID)
    // await getProjectDocs(projectID)
  }

  
    return (
      <View style={modalStyle}>
        <View className='options-modal-item'>
          <Text>Close</Text>
          <TouchableOpacity onPress={onClose}><Text>...</Text></TouchableOpacity>
        </View>
        
        <Button title="Favorite Project" onPress={() => handleFavoriteProject()} />
        <Button title="Edit Project" onPress={setEditing} />
        {/* <View className='options-modal-item'>
          <View>Delete Project</View>
          <View><FaTrashAlt size={20} onClick={() => handleDeleteProject(projectID, projectAAs, projectStations, setProjects, setFiltered, orgCode, handleSelectedProject)}/></View>
        </View> */}
        <Button title="Delete Project" onPress={async () => {await handleDeleteProject(projectID, projectAAs, projectStations, setProjects, setFiltered, orgCode, handleSelectedProject); onClose()}} />
        
      </View>
    );
};

const Project = ({projectName, projectID, showProjectName = true, projObj, favorite}) => {
    const {projects, setProjects,setFiltered, setProjectID, orgCode,
      userEmail, setOrgCode, setOrgs, setLicense, orgs} = useGlobalState()
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [editing, setEditing] = useState(false)
    const [newName, setNewName] = useState(projectName)
    const [buttonPosition, setButtonPosition] = useState({ top: 0, right: 0 });
    const handleCloseModal = () => {
      setIsModalVisible(false);
    };
    const handleEditing = () => {
      setEditing(prev => !prev)
    }
    const handleButtonClick = (event) => {
        // const buttonRect = event.target.getBoundingClientRect();
        // setButtonPosition({ top: buttonRect.top, right: window.innerWidth - buttonRect.right });
        setIsModalVisible(!isModalVisible);
      };
    const handleSubmit = async () => {
      newProj = projObj
      newProj.projectName = newName
      await editProject(projectID, newProj)
    }


    const handleSelectedProject = async (projectID) => {
      setProjectID(projectID)
      await getProjectAAs(projectID)
      await getProjectStations(projectID)
      // await getProjectDocs(projectID)
    }

    const handleFavoriteProject = async () => {
      await favoriteProject(projectID, !favorite)
      await fillProjects(setProjects, setFiltered, setProjectID, orgCode, handleSelectedProject, userEmail, setOrgCode, setOrgs, setLicense, orgs, false)
    }
    return (
    <View style={styles.project}>
      <TouchableOpacity onPress={() => handleFavoriteProject()}><View style={{width: 10, height: 10, backgroundColor: favorite ? "yellow" : "white", borderWidth: 1}}/></TouchableOpacity>
      {editing ? <TextInput style={{borderWidth: 1}} value={newName} onChangeText={setNewName} /> : <Text>{projectName}</Text>}
      {editing ? <Button title="Submit" onPress={handleSubmit} /> : null}
      <Modal 
          visible={isModalVisible} 
          position={buttonPosition} 
          onClose={handleCloseModal}
          projectID={projectID}
          setEditing={handleEditing}
          editing={editing}
          favorite={favorite}
      />
      <TouchableOpacity onPress={handleButtonClick}>
        <Text>...</Text>
      </TouchableOpacity>
      <View style={styles.assetButtonContainer}>
        <Button title="ecoScan" />
        <Button title="ecoSnap" />
      </View>
    </View>
    )
}


const styles = StyleSheet.create({
  project: {
    height: 100,
    margin: 10,
    marginTop: 50,
    borderWidth: 1,
    padding: 10,
  },
  assetButtonContainer: {
    display: "flex",
    flexDirection: "row",
    width: 200
  },
  page: {
    overflow: "auto",
    height: "100%"
  }
});

export default Project