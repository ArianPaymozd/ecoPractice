import React, { useState } from 'react'
import { FaPlus } from 'react-icons/fa';
import { BsFillXSquareFill } from 'react-icons/bs';
import { useGlobalState } from '../Context';
import { handleCreateAA, handleCreateDoc, handleCreateStation } from '../helpers/catalogHelpers';
import { Button, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Svg, SvgXml } from 'react-native-svg';

const AddProjAssets = (props) => {
  const [name, setName] = useState("")
  const {app} = props
  const {projectID, getProjectStations, getProjectDocs, getProjectAAs, setSelectedApp, projects} = useGlobalState()

  const handleCreate = async () => {
    switch (app) {
      case 'ecoscan':
        await handleCreateAA(name, projectID, props.toggleHandler, getProjectAAs, setSelectedApp)
        break;
      case 'ecosnap':
        await handleCreateStation(name, projectID, props.toggleHandler, getProjectStations, setSelectedApp, projects.filter(project => project.projectID === projectID)[0].projectName)
        break;
      case 'ecodocs':
        await handleCreateDoc(name, projectID, props.toggleHandler, getProjectDocs, setSelectedApp)
        break;
    }
  }
  return (
      <View 
        className='col-item-wrapper' 
        style={{display: props.display}}
      >
        <View className='add-asset-wrapper'>
          <View className='col-item'>
            <View className='col-item-title'>
              {/* <span className='col-item-aaName'>AA1</span> */}
              <TextInput placeholder={`Add ${app === 'ecoscan' ? 'AA' : 'Station'}`} value={name} onChangeText={setName} />
              <TouchableOpacity onPress={() => props.toggleHandler(null)}><Text>X</Text></TouchableOpacity>
            </View>
          </View>
          <View className='col-item-open'>
            <TouchableOpacity onPress={() => handleCreate()}><Text className='open-item'>Save asset for {app}</Text></TouchableOpacity>
            <Text>+</Text>
          </View>
        </View>
      </View>
  );
};

export default AddProjAssets;