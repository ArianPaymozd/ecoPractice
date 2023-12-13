
import { useEffect, useState } from 'react';
import { useGlobalState } from '../Context';
import { handleDeleteAA, handleDeleteStation, redirect } from '../helpers/projectHandlers';
import { Button, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { editAA, editStation } from '../helpers/fetchHelpers';
import { useUniversalState } from '../../Context';

const Modal = ({ visible, position, onClose, app, idx, setEditing }) => {
    const {getProjectAAs, getProjectStations, getProjectDocs, projectAAs, projectStations} = useGlobalState()
    const {projectID} = useUniversalState()
    if (!visible) return null;

    const handleDelete = async () => {
      switch (app) {
        case 'ecoscan':
          await handleDeleteAA(idx, false, projectAAs, projectID, getProjectAAs)
          break;
        case 'ecosnap':
          await handleDeleteStation(idx, false, projectStations, projectID, getProjectStations)
          break;
        case 'ecodocs':
          await handleCreateDoc(projectID, props.toggleHandler, getProjectDocs, setSelectedApp)
          break;
      }
    }

    const text = {
      'ecoscan': 'AA',
      'ecosnap': 'Station',
      'ecodocs': 'Doc'
    }
  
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
      zIndex: 2
    };
  
    return (
      <View style={modalStyle}>
        <View className='options-modal-item'>
          <Text>Options</Text>
          <TouchableOpacity onPress={onClose}><Text>...</Text></TouchableOpacity>
        </View>
        
        <Button title="Edit Project" onPress={setEditing} />
        <Button title="Delete Project" onPress={async () => {handleDelete(); onClose()}} />
        
      </View>
    );
};

const SubProject = (props) => {
    const {subProjectName = "", info, date, app, idx, projectName, subProjectID} = props
    const {projectAAs, projectDocs, projectStations, getProjectAAs} = useGlobalState()
    const {projectID, setAppState, setStationID, firstName, lastName} = useUniversalState()
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [editing, setEditing] = useState(false)
    const [newName, setNewName] = useState(subProjectName)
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
      switch (app) {
        case 'ecoscan':
          await editAA(subProjectID, newName)
          await getProjectAAs(projectID)
          break;
        case 'ecosnap':
          await editStation(subProjectID, newName)
          break;
        // case 'ecodocs':
        //   await handleCreateDoc(projectID, props.toggleHandler, getProjectDocs, setSelectedApp)
        //   break;
        default: 
          return null
      }
    }


    const handleRedirect = async () => {
      switch (app) {
        case 'ecoscan':
          await redirect(`${process.env.REACT_APP_ECOSCAN_FRONT}`, projectID, projectAAs[idx].aaID, projectName)
          break;
        case 'ecosnap':
          setStationID(subProjectID)
          setAppState(1)
          break;
        case 'ecodocs':
          await redirect(`${process.env.REACT_APP_ECODOCS_FRONT}`, projectID, projectDocs[idx].docID, projectName)
          break;
      }
    }
    return (
       <TouchableOpacity onPress={() => handleRedirect()}>
          <View style={styles.project}>
            <View style={styles.info}>
                <View>
                  {editing ? <TextInput style={{borderWidth: 1}} value={newName} onChangeText={setNewName} /> : <Text>{subProjectName}</Text>}
                  {editing ? <Button title="Submit" onPress={handleSubmit} /> : null}
                  <TouchableOpacity onPress={handleButtonClick}>
                    <Text>[MORE]...</Text>
                  </TouchableOpacity>
                </View>
                <View>
                  <Text>{date}</Text>
                  <Text>Riverine</Text>
                  <Text>{info}...</Text>
                </View>
                {app === 'ecoscan' && <View>
                    <View>
                        {/* image */}
                    </View>
                    <View>
                        <Text>+ Add Assignees</Text>
                    </View>
                </View>}
                
            </View>
            <Modal 
                visible={isModalVisible} 
                position={buttonPosition} 
                onClose={handleCloseModal}
                app={app}
                idx={idx}
                setEditing={handleEditing}
            />
            <View>
              <TouchableOpacity  onPress={() => handleRedirect()}><Text>Open {subProjectName} in {app}</Text>
              </TouchableOpacity>
              <Text>{">"}</Text>
            </View>
          </View>
        </TouchableOpacity>
    )
}


const styles = StyleSheet.create({
  project: {
    borderWidth: 1,
    backgroundColor: 'gray',
    height: "100%"
  },
  info: {
    width: "100%", 
    color: 'white'
  },
  page: {
    overflow: "auto",
    height: "100%"
  }
});
export default SubProject