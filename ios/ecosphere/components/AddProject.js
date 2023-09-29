import React, { useState, useRef } from 'react'
import { useGlobalState } from '../Context'
import { BsFillXSquareFill } from 'react-icons/bs';
import { Button, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Svg } from 'react-native-svg';
// import '../pages/Catalog'

const AddProject = (props) => {
    const {selectedApp} = useGlobalState()
    const {createHandler, closeHandler} = props
    const [newProjectName, setNewProjectName] = useState('')
    const newProjectNameRef = useRef(null)
    newProjectNameRef.current = newProjectName
    return (
        <View className="project-naming-page">
          <View className="project-naming-container">
            <TextInput
              onChangeText={(e) => setNewProjectName(e.target.value)}
              type="text"
              maxLength="250"
              className="create-project-text-field"
              id="outlined-basic"
              placeholder={selectedApp === "ecosphere" ? "Enter Project Name:" : "AA Name"}
            />
            <TouchableOpacity onPress={() => closeHandler(false)}><Svg><BsFillXSquareFill/></Svg></TouchableOpacity>
          </View> 
          {
            newProjectName.length > 0 && 
            // <View
            //   className="project-naming-submit"
            //   onClick={() => createHandler(newProjectNameRef.current)}
            // >
            //   <span>Submit</span>
            // </View>

            <Button title="Submit" customClass="project-naming-submit" onPress={() => createHandler(newProjectNameRef.current) } />
          }
        </View>
    )
}

export default AddProject