import { useEffect, useState } from 'react';
import { useGlobalState } from '../Context';
import { handleDeleteAA, handleDeleteStation, redirect } from '../helpers/projectHandlers';
import { Button, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { editAA, editStation } from '../helpers/fetchHelpers';
import { useUniversalState } from '../../Context';

import EcoMore from '../assets/icons/EcoMore.svg';

const Modal = ({ visible, position, onClose, app, idx, setEditing }) => {
  const { getProjectAAs, getProjectStations, getProjectDocs, projectAAs, projectStations } = useGlobalState();
  const { projectID } = useUniversalState();
  if (!visible) return null;

  const handleDelete = async () => {
    switch (app) {
      case 'ecoscan':
        await handleDeleteAA(idx, false, projectAAs, projectID, getProjectAAs);
        break;
      case 'ecosnap':
        await handleDeleteStation(idx, false, projectStations, projectID, getProjectStations);
        break;
      case 'ecodocs':
        await handleCreateDoc(projectID, props.toggleHandler, getProjectDocs, setSelectedApp);
        break;
    }
  };

  const text = {
    ecoscan: 'AA',
    ecosnap: 'Station',
    ecodocs: 'Doc',
  };

  const modalStyle = {
    display: 'flex',
    flexDirection: 'column',
    position: 'absolute',
    top: position.top,
    right: position.right + 10,
    height: '5em',
    width: '5em',
    backgroundColor: '#37393d',
    borderRadius: '6px',
    padding: '10px',
    boxShadow: '0px 7px 15px rgba(0, 0, 0, 0.3)',
    zIndex: 2,
  };

  return (
    <View style={modalStyle}>
      <View>
        <Text>Options</Text>
        {/* <TouchableOpacity onPress={onClose}><Text>...</Text></TouchableOpacity> */}
      </View>

      <Button title='Edit Project' onPress={setEditing} />
      <Button
        title='Delete Project'
        onPress={async () => {
          handleDelete();
          onClose();
        }}
      />
    </View>
  );
};

const SubProject = (props) => {
  const { subProjectName = '', info, date, app, idx, projectName, subProjectID, showMore = false } = props;
  const {
    projectAAs,
    projectDocs,
    projectStations,
    getProjectAAs,
    isModalVisible,
    setIsModalVisible,
    setModalProjectID,
    setShowMainNav,
    listView
  } = useGlobalState();
  const { projectID, setAppState, setStationID, firstName, lastName } = useUniversalState();
  const [editing, setEditing] = useState(false);
  const [newName, setNewName] = useState(subProjectName);
  const [lines, setLines] = useState(1);
  const [buttonPosition, setButtonPosition] = useState({ top: 0, right: 0 });
  const handleCloseModal = () => {
    setIsModalVisible(false);
  };
  const handleEditing = () => {
    setEditing((prev) => !prev);
  };
  const handleButtonClick = (event) => {
    // const buttonRect = event.target.getBoundingClientRect();
    // setButtonPosition({ top: buttonRect.top, right: window.innerWidth - buttonRect.right });
    setIsModalVisible(true);
    setModalProjectID(subProjectID);
    setShowMainNav(false);
  };
  const handleSubmit = async () => {
    switch (app) {
      case 'ecoscan':
        await editAA(subProjectID, newName);
        await getProjectAAs(projectID);
        break;
      case 'ecosnap':
        await editStation(subProjectID, newName);
        break;
      // case 'ecodocs':
      //   await handleCreateDoc(projectID, props.toggleHandler, getProjectDocs, setSelectedApp)
      //   break;
      default:
        return null;
    }
  };

  const handleRedirect = async () => {
    switch (app) {
      case 'ecoscan':
        // await redirect(`${process.env.REACT_APP_ECOSCAN_FRONT}`, projectID, projectAAs[idx].aaID, projectName);
        break;
      case 'ecosnap':
        setStationID(subProjectID);
        setAppState(1);
        break;
      case 'ecodocs':
        // await redirect(`${process.env.REACT_APP_ECODOCS_FRONT}`, projectID, projectDocs[idx].docID, projectName);
        break;
    }
  };


  <TouchableOpacity onPress={() => handleRedirect()}>
  <View style={{ ...styles.project, paddingLeft: 16 }}>
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
      {editing ?
        <TextInput style={{ borderWidth: 1 }} value={newName} onChangeText={setNewName} />
      : <Text numberOfLines={2} style={{ ...styles.assetNameText }}>
          {subProjectName}
        </Text>
      }
      {editing ?
        <Button title='Submit' onPress={handleSubmit} />
      : null}
      <TouchableOpacity style={{ ...styles.moreButtonPadding }} onPress={handleButtonClick}>
        <EcoMore />
      </TouchableOpacity>
    </View>
    <View style={{ marginTop: 10 }}>
      <Text style={{ ...styles.assetCreatorText }}>Name</Text>
    </View>
    <View style={{ marginTop: 8 }}>
      <Text style={{ ...styles.assetDateText }}>{date}</Text>
      {/* <Text>Riverine</Text>
            <Text>{info}...</Text> */}
    </View>

    {/* {app === 'ecoscan' && <View>
              <View>
                  <Text>+ Add Assignees</Text>
              </View>
            </View>} */}
    {/* <View>
          <TouchableOpacity  onPress={() => handleRedirect()}><Text>Open {subProjectName} in {app}</Text>
          </TouchableOpacity>
          <Text>{">"}</Text>
        </View> */}
  </View>
</TouchableOpacity>
  return listView ?
      <TouchableOpacity onPress={() => handleRedirect()}>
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
                {subProjectName}
              </Text>
              {showMore && <TouchableOpacity
                onPress={handleButtonClick}
                style={{ ...styles.projectMoreBtn, justifyContent: 'center' }}
              >
                <EcoMore />
              </TouchableOpacity>}
            </View>
            <View style={{ marginTop: lines === 2 ? 12 : 24 }}>
              <Text style={{ ...styles.projectClientText }}>Name</Text>
            </View>
            <View style={{ marginTop: 4 }}>
              <Text style={{ ...styles.projectNumberText }}>{date}</Text>
            </View>
          </View>
          {/* <View style={styles.assetButtonContainer}></View> */}
        </View>
      </TouchableOpacity>
    : <TouchableOpacity onPress={() => handleRedirect()}>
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
                {subProjectName}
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
              <Text style={{ ...styles.projectClientText }}>Name</Text>
            </View>
            <View style={{ marginTop: 4 }}>
              <Text style={{ ...styles.projectNumberText }}>{date}</Text>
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

export default SubProject;
