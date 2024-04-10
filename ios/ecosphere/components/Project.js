import {
  FaGripVertical,
  FaBell,
  FaCog,
  FaUsers,
  FaEllipsisV,
  FaPlusSquare,
  FaLeaf,
  FaChevronRight,
  FaPencilAlt,
  FaTrashAlt,
} from 'react-icons/fa';
import { BsFillXSquareFill } from 'react-icons/bs';
import { useEffect, useState } from 'react';
import { useGlobalState } from '../Context';
import { handleDeleteAA, handleDeleteProject, handleDeleteStation, redirect } from '../helpers/projectHandlers';
import { Button, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { editProject, favoriteProject } from '../helpers/fetchHelpers';
import { fillProjects } from '../helpers/catalogHelpers';
import Modal from './Modal';
import { useUniversalState } from '../../Context';

import EcoMore from '../assets/icons/EcoMore.svg';

const Project = ({ projectName, projectID, showProjectName = true, projObj, favorite, showMore = false }) => {
  const {
    projects,
    setProjects,
    setFiltered,
    orgCode,
    setOrgCode,
    setOrgs,
    orgs,
    getProjectAAs,
    getProjectStations,
    isModalVisible,
    setIsModalVisible,
    setModalProjectID,
    setShowMainNav,
    listView,
    setListView,
  } = useGlobalState();
  const { setProjectID, setBuffering, setLogo, setProjectClient, isConnected, updateStations } = useUniversalState();
  const { userEmail } = useUniversalState();
  const [editing, setEditing] = useState(false);
  const [newName, setNewName] = useState(projectName);
  const [buttonPosition, setButtonPosition] = useState({ top: 0, right: 0 });
  const [lines, setLines] = useState(1);
  const handleCloseModal = () => {
    setIsModalVisible(false);
    setModalProjectID('');
  };
  const handleEditing = () => {
    setEditing((prev) => !prev);
  };
  const handleButtonClick = (event) => {
    // const buttonRect = event.target.getBoundingClientRect();
    // setButtonPosition({ top: buttonRect.top, right: window.innerWidth - buttonRect.right });
    setIsModalVisible(true);
    setModalProjectID(projectID);
    setShowMainNav(false);
  };
  const handleSubmit = async () => {
    newProj = projObj;
    newProj.projectName = newName;
    await editProject(projectID, newProj);
  };
  const handleSelectedProject = async (projectID) => {
    setBuffering(true);
    setProjectID(projectID);
    setProjectClient(projObj.projectClient);
    // await getProjectAAs(projectID);
    await updateStations(projectID);
    await getProjectStations(projectID);
    setBuffering(false);
    // await getProjectDocs(projectID)
  };
  const handleFavoriteProject = async () => {
    await favoriteProject(projectID, !favorite);
    await fillProjects(
      isConnected,
      setLogo,
      setProjects,
      setFiltered,
      setProjectID,
      orgCode,
      handleSelectedProject,
      userEmail,
      setOrgCode,
      setOrgs,
      orgs,
      false
    );
  };
  return listView ?
      <TouchableOpacity onPress={() => handleSelectedProject(projectID)}>
        <View style={{ ...styles.project, paddingLeft: 16 }}>
          <View>
            <View
              style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 16 }}
            >
              <Text
                numberOfLines={2}
                style={{ ...styles.projectNameText, width: '85%' }}
                onTextLayout={({ nativeEvent: { lines } }) => {
                  setLines(lines.length);
                }}
              >
                {projectName}
              </Text>
              {showMore && <TouchableOpacity
                onPress={handleButtonClick}
                style={{ ...styles.projectMoreBtn, justifyContent: 'center' }}
              >
                <EcoMore />
              </TouchableOpacity>}
            </View>
            <View style={{ marginTop: lines === 2 ? 12 : 24 }}>
              <Text style={{ ...styles.projectClientText }}>{projObj.projectClient}</Text>
            </View>
            <View style={{ marginTop: 4 }}>
              <Text style={{ ...styles.projectNumberText }}>{projObj.projectNumber}</Text>
            </View>
          </View>
          {/* <View style={styles.assetButtonContainer}></View> */}
        </View>
      </TouchableOpacity>
    : <TouchableOpacity onPress={() => handleSelectedProject(projectID)}>
        <View style={{ ...styles.project, paddingLeft: 16 }}>
          <View>
            <View
              style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 16 }}
            >
              <Text
                numberOfLines={3}
                style={{ ...styles.projectNameText, width: '75%' }}
                onTextLayout={({ nativeEvent: { lines } }) => {
                  setLines(lines.length);
                }}
              >
                {projectName}
              </Text>
              <TouchableOpacity
                onPress={handleButtonClick}
                style={{ ...styles.projectMoreBtn, justifyContent: 'center' }}
              >
                <EcoMore />
              </TouchableOpacity>
            </View>
            <View
              style={{
                marginTop:
                  lines === 1 ? 56
                  : lines === 2 ? 44
                  : 24,
              }}
            >
              <Text style={{ ...styles.projectClientText }}>{projObj.projectClient}</Text>
            </View>
            <View style={{ marginTop: 4 }}>
              <Text style={{ ...styles.projectNumberText }}>{projObj.projectNumber}</Text>
            </View>
          </View>
          {/* <View style={styles.assetButtonContainer}></View> */}
        </View>
      </TouchableOpacity>;
};

const styles = StyleSheet.create({
  project: {
    height: '100%',
    backgroundColor: 'rgba(90, 90, 90, 0.48)',
    borderRadius: 7,
  },
  assetButtonContainer: {
    display: 'flex',
    flexDirection: 'row',
    width: '100%',
  },
  page: {
    overflow: 'auto',
    height: '100%',
  },
  projectNameText: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 14,
    color: '#f1f1f1',
    width: '79%',
  },
  projectClientText: {
    fontFamily: 'Poppins-Medium',
    fontSize: 11,
    color: '#cccccc',
  },
  projectNumberText: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 12,
    color: '#f1f1f1',
  },

  projectMoreBtn: {
    zIndex: 30,
    width: 30,
    height: 25,
    justifyContent: 'flex-end',
    flexDirection: 'row',
  },
});

export default Project;
