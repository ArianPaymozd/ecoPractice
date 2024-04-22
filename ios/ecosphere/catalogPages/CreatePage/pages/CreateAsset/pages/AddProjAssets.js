import React, { useState } from 'react';
import { useGlobalState } from '../../../../../Context';
import {  Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useUniversalState } from '../../../../../../Context';
import { gridArea } from '../../../../../../layoutHelpers';

import EcoBack from '../../../../../assets/icons/EcoBack.svg';
import SlideUp from '../../../../../../universalComponents/SlideUp';

const AddProjAssets = ({useCreatePageHelpers}) => {
  const {
    setShowAddAssetState,
    populateCreatePage,
    showAddAssetState,
  } = useGlobalState();

  const {
    getResponsiveHeight,
    getResponsiveWidth,
  } = useUniversalState();



  const {
    name, setName,



    buttonDimentions,
    
    
    
    closePage,



    handleCreateAsset,



    styles
  } = useCreatePageHelpers


  return (
    <SlideUp toggler={() => (populateCreatePage ? closePage() : setShowAddAssetState(''))} padding={true} zIndex={102}>
      <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: getResponsiveHeight(28) }}>
        <TouchableOpacity onPress={() => (populateCreatePage ? closePage() : setShowAddAssetState(''))}>
          <EcoBack />
        </TouchableOpacity>
        <View style={{ marginLeft: getResponsiveWidth(20) }}>
          <Text style={{ ...styles.header }}>
            New Asset - {showAddAssetState.length >= 4 ? showAddAssetState.slice(0, 3) + showAddAssetState.charAt(3).toUpperCase() + showAddAssetState.slice(4) : showAddAssetState}
          </Text>
        </View>
      </View>
      <View style={{}}>
        <View style={{ marginTop: getResponsiveHeight(36) }}>
          <TextInput
            placeholder={`New Asset Name`}
            value={name}
            onChangeText={setName}
            style={{ ...styles.inputBox, ...styles.inputText }}
            placeholderTextColor={styles.placeholderInputText.color}
            placeholderStyle={styles.placeholderInputText.fontFamily}
          />
        </View>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: getResponsiveHeight(52), marginBottom: getResponsiveHeight(36) }}>
          <TouchableOpacity
            style={{ ...styles.backButton, ...buttonDimentions }}
            onPress={() => {
              closePage();
            }}
          >
            <Text style={{ ...styles.buttonText }}>Cancel</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {
              handleCreateAsset();
            }}
            style={{ ...styles.createButton, ...buttonDimentions }}
          >
            <Text style={{ ...styles.buttonText }}>Create</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SlideUp>
  );
};

export default AddProjAssets;
