import React, { useState, useRef } from 'react';
import { useGlobalState } from '../Context';
import { BsFillXSquareFill } from 'react-icons/bs';
import { Button, TextInput, TouchableOpacity, View } from 'react-native';
import { Svg } from 'react-native-svg';

const AddProject = (props) => {
  const { selectedApp } = useGlobalState();
  const { createHandler, closeHandler } = props;
  const [newProjectName, setNewProjectName] = useState('');
  const newProjectNameRef = useRef(null);
  newProjectNameRef.current = newProjectName;
  return (
    <View className='project-naming-page'>
      <View className='project-naming-container'>
        <TextInput
          onChangeText={(e) => setNewProjectName(e.target.value)}
          type='text'
          maxLength='250'
          className='create-project-text-field'
          id='outlined-basic'
          placeholder={selectedApp === 'ecosphere' ? 'Enter Project Name:' : 'AA Name'}
        />
        <TouchableOpacity onPress={() => closeHandler(false)}>
          <Svg>
            <BsFillXSquareFill />
          </Svg>
        </TouchableOpacity>
      </View>
      {newProjectName.length > 0 && (

        <Button
          title='Submit'
          customClass='project-naming-submit'
          onPress={() => createHandler(newProjectNameRef.current)}
        />
      )}
    </View>
  );
};

export default AddProject;
