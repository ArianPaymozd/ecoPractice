import React, { useState } from 'react';
import { FaPlus } from 'react-icons/fa';
import { BsFillXSquareFill } from 'react-icons/bs';
import { useGlobalState } from '../Context';
import { handleCreateAA, handleCreateDoc, handleCreateStation } from '../helpers/catalogHelpers';
import { Button, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Svg, SvgXml } from 'react-native-svg';
import { useUniversalState } from '../../Context';
import { gridArea } from '../../layoutHelpers';

import EcoBack from '../assets/icons/EcoBack.svg';

const AddProjAssets = (props) => {
  const [name, setName] = useState('');
  const { app, toggleHandler, projectID } = props;
  const {
    getProjectStations,
    getProjectDocs,
    getProjectAAs,
    setSelectedApp,
    projects,
    setShowAddAssetState,
    setShowCreatePage,
    populateCreatePage,
    deviceWidth,
  } = useGlobalState();

  const { setProjectID, setBuffering, userEmail, firstName, lastName, setPopupMsgState, setClearPopupState, getResponsiveHeight, getResponsiveWidth } =
    useUniversalState();

    const styles = StyleSheet.create({
      header: {
        color: '#f1f1f1',
        fontSize: getResponsiveHeight(20),
        fontFamily: 'Poppins-SemiBold',
      },
      backButton: {
        backgroundColor: '#3f3f3f',
        borderRadius: 9999,
        paddingVertical: getResponsiveHeight(12),
        flexDirection: 'row',
        justifyContent: 'center',
      },
      createButton: {
        backgroundColor: '#76b1cc',
        borderRadius: 9999,
        paddingVertical: getResponsiveHeight(12),
        flexDirection: 'row',
        justifyContent: 'center',
      },
      buttonText: {
        color: '#f1f1f1',
        fontFamily: 'Poppins-SemiBold',
        fontSize: getResponsiveHeight(16),
      },
      slideUp: {
        backgroundColor: '#1e1e1e',
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        zIndex: 100,
      },
      inputBox: {
        borderColor: 'rgba(204, 204, 204, 0.6)',
        borderRadius: 9,
        backgroundColor: '#2a2a2a',
        paddingBottom: getResponsiveHeight(15),
        paddingTop: getResponsiveHeight(15),
        paddingLeft: getResponsiveWidth(24),
        borderWidth: 1,
      },
      placeholderInputText: {
        color: '#cccccc',
        fontFamily: 'Poppins-Regular',
        fontSize: getResponsiveHeight(14),
      },
      inputText: {
        color: '#f1f1f1',
        fontFamily: 'Poppins-Medium',
        fontSize: getResponsiveHeight(14),
      },
    });

  const handleCreate = async () => {
    switch (app) {
      case 'ecoscan':
        setSelectedApp('ecoscan');
        try {
          await handleCreateAA(
            name,
            projectID,
            props.toggleHandler,
            getProjectAAs,
            setSelectedApp,
            userEmail,
            firstName,
            lastName
          );
          setPopupMsgState({ message: `${name} has been created.`, success: true });
          setClearPopupState(true);
        } catch (error) {
          setPopupMsgState({ message: 'An error has occurred. Please try again.', success: false });
          setClearPopupState(true);
        }

        break;
      case 'ecosnap':
        setSelectedApp('ecosnap');
        try {
          await handleCreateStation(
            name,
            projectID,
            props.toggleHandler,
            getProjectStations,
            setSelectedApp,
            projects.filter((project) => project.projectID === projectID)[0].projectName,
            `${firstName} ${lastName}`
          );
          setPopupMsgState({ message: `${name} has been created.`, success: true });
          setClearPopupState(true);
        } catch (error) {
          setPopupMsgState({ message: 'An error has occurred. Please try again.', success: false });
          setClearPopupState(true);
        }
        break;
      case 'ecodocs':
        setSelectedApp('ecodocs');
        try {
          await handleCreateDoc(name, projectID, props.toggleHandler, getProjectDocs, setSelectedApp);
          setPopupMsgState({ message: `${name} has been created.`, success: true });
          setClearPopupState(true);
        } catch (error) {
          setPopupMsgState({ message: 'An error has occurred. Please try again.', success: false });
          setClearPopupState(true);
        }
        break;
    }
    setProjectID(projectID);
    toggleHandler();
  };

  const buttonDimentions = {
    width: getResponsiveWidth(171),
    height: getResponsiveHeight(48)
  }
  return (
    <View style={{ ...gridArea(844, 9, [565, 0, 844, 9]), ...styles.slideUp }}>
      <View style={{ ...gridArea(844, 9, [0, 1, 844, 8]) }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: getResponsiveHeight(28) }}>
          <TouchableOpacity onPress={() => (populateCreatePage ? toggleHandler() : setShowAddAssetState(''))}>
            <EcoBack />
          </TouchableOpacity>
          <View style={{ marginLeft: getResponsiveWidth(20) }}>
            <Text style={{ ...styles.header }}>
              New Asset - {app.length >= 4 ? app.slice(0, 3) + app.charAt(3).toUpperCase() + app.slice(4) : app}
            </Text>
          </View>
        </View>
        <View style={{}}>
          <View style={{ marginTop: getResponsiveHeight(36) }}>
            {/* <span className='col-item-aaName'>AA1</span> */}
            <TextInput
              placeholder={`New Asset Name`}
              value={name}
              onChangeText={setName}
              style={{ ...styles.inputBox, ...styles.inputText }}
              placeholderTextColor={styles.placeholderInputText.color}
              placeholderStyle={styles.placeholderInputText.fontFamily}
            />
          </View>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: getResponsiveHeight(52) }}>
            <TouchableOpacity
              style={{ ...styles.backButton, ...buttonDimentions }}
              onPress={() => {
                toggleHandler();
              }}
            >
              <Text style={{ ...styles.buttonText }}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                handleCreate();
              }}
              style={{ ...styles.createButton, ...buttonDimentions }}
            >
              <Text style={{ ...styles.buttonText }}>Create</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
};

export default AddProjAssets;
