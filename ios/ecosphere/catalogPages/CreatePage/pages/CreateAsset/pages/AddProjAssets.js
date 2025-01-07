import React, { useState } from 'react';
import { useGlobalState } from '../../../../../Context';
import {  Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useUniversalState } from '../../../../../../Context';
import { gridArea } from '../../../../../../layoutHelpers';

import EcoBack from '../../../../../assets/icons/EcoBack.svg';
import SlideUp from '../../../../../../universalComponents/SlideUp';
import SvgButton from '../../../../../../ecoUI/SvgButton';
import ColoredSnapCard from '../../../../../../ecoUI/ColoredSnapCard';

const AddProjAssets = ({useCreatePageHelpers}) => {
  const {
    setShowAddAssetState,
    populateCreatePage,
    showAddAssetState,
  } = useGlobalState();

  const {
    getResponsiveHeight,
    getResponsiveWidth,
    deviceHeight,
    deviceWidth,
  } = useUniversalState();



  const {
    name, setName,
    ecosnapPhotoNum, setEcosnapPhotoNum,



    buttonDimentions,
    
    
    
    closePage,



    handleCreateAsset,
    handleCreateOneOffStation,



    styles
  } = useCreatePageHelpers


  return (
    <>
      {showAddAssetState === "ecosnap" && !ecosnapPhotoNum && <View 
          style={{ 
            position: "absolute",
            width: deviceWidth,
            height: deviceHeight,
            top: 0,
            left: 0,
            zIndex: 21,
            backgroundColor: "#222222",
            paddingHorizontal: getResponsiveWidth(16),
          }}
        >
          <SvgButton
            onPress={() => {
              populateCreatePage ? closePage() : setShowAddAssetState('')
            }}
            style={{ 
              marginTop: getResponsiveHeight(75),
              alignSelf: "flex-start",
            }}
          >
            <EcoBack />
          </SvgButton>
          <Text
            style={{
              fontSize: getResponsiveHeight(24),
              color: "#F1F1F1",
              fontFamily: "Poppins-SemiBold",
              marginTop: getResponsiveHeight(24),
            }}
          >
            What type of pictures are you taking today?
          </Text>
          <Text
            style={{
              fontSize: getResponsiveHeight(16),
              color: "#F1F1F1",
              fontFamily: "Poppins-Italic",
              marginTop: getResponsiveHeight(24),
            }}
          >
            Select an option:
          </Text>
          <Text
            style={{
              fontSize: getResponsiveHeight(13),
              color: "#F1F1F1",
              fontFamily: "Poppins-Italic",
              marginTop: getResponsiveHeight(12),
            }}
          >
            * Please note that the option you choose cannot be changed for future uploads to the same file.
          </Text>
          {/* <TouchableOpacity
            onPress={() => {
              setEcosnapPhotoNum(8);         
            }}
            style={{
              marginTop: getResponsiveHeight(32),
            }}
          >
            <ColoredSnapCard 
              number={8} 
              subtext={'Covers directions N, E, S, W, NE, SE, SW, NW'}
              color={'#98C93C'}
            />
          </TouchableOpacity> */}
          <TouchableOpacity
            onPress={() => {
              setEcosnapPhotoNum(8);         
            }}
            style={{
              width: getResponsiveWidth(358),
              height: getResponsiveHeight(92),
              marginTop: getResponsiveHeight(32),
              borderWidth: 2,
              borderColor: "#98C93C",
              borderRadius: 9,
              paddingHorizontal: getResponsiveWidth(24),
              paddingVertical: getResponsiveHeight(16),
            }}
          >
            <Text
              style={{
                fontSize: getResponsiveHeight(16),
                color: "#F1F1F1",
                fontFamily: "Poppins-SemiBold",
              }}
            >
              8 Photos
            </Text>
            <Text
              style={{
                fontSize: getResponsiveHeight(13),
                color: "#F1F1F1",
                fontFamily: "Poppins-Italic",
                marginTop: getResponsiveHeight(16),
              }}
            >
              Covers directions <Text style={{fontFamily: "Poppins-SemiBold"}}>N, E, S, W, NE, SE, SW, NW</Text>
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {
              setEcosnapPhotoNum(4);
            }}
            style={{
              width: getResponsiveWidth(358),
              height: getResponsiveHeight(92),
              marginTop: getResponsiveHeight(20),
              paddingHorizontal: getResponsiveWidth(24),
              paddingVertical: getResponsiveHeight(16),
              borderWidth: 2,
              borderColor: "#91C5B7",
              borderRadius: 9,
            }}
          >
            <Text
              style={{
                fontSize: getResponsiveHeight(16),
                color: "#F1F1F1",
                fontFamily: "Poppins-SemiBold",
              }}
            >
              4 Photos
            </Text>
            <Text
              style={{
                fontSize: getResponsiveHeight(13),
                color: "#F1F1F1",
                fontFamily: "Poppins-Italic",
                marginTop: getResponsiveHeight(16),
              }}
            >
              Covers directions <Text style={{fontFamily: "Poppins-SemiBold"}}>N, E, S, W</Text>
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {
              setEcosnapPhotoNum(1);
            }}
            style={{
              width: getResponsiveWidth(358),
              height: getResponsiveHeight(92),
              marginTop: getResponsiveHeight(20),
              paddingHorizontal: getResponsiveWidth(24),
              paddingVertical: getResponsiveHeight(16),
              borderWidth: 2,
              borderColor: "#93DDFF",
              borderRadius: 9,
            }}
          >
            <Text
              style={{
                fontSize: getResponsiveHeight(16),
                color: "#F1F1F1",
                fontFamily: "Poppins-SemiBold",
              }}
            >
              Single Photo
            </Text>
            <Text
              style={{
                fontSize: getResponsiveHeight(13),
                color: "#F1F1F1",
                fontFamily: "Poppins-Italic",
                marginTop: getResponsiveHeight(16),
              }}
            >
              Covers any bearing angle 
            </Text>
          </TouchableOpacity>
          <View 
            style={{
              marginTop: getResponsiveHeight(24),
              width: getResponsiveWidth(358),
              height: 1,
              backgroundColor: "#CCCCCC",
              opacity: 0.6,
            }}
          />
          <TouchableOpacity
            onPress={() => {
              handleCreateOneOffStation(1);
            }}
            style={{
              width: getResponsiveWidth(358),
              height: getResponsiveHeight(112),
              marginTop: getResponsiveHeight(24),
              paddingHorizontal: getResponsiveWidth(24),
              paddingVertical: getResponsiveHeight(16),
              borderWidth: 2,
              borderColor: "#8BC7FF",
              borderRadius: 9,
            }}
          >
            <Text
              style={{
                fontSize: getResponsiveHeight(16),
                color: "#F1F1F1",
                fontFamily: "Poppins-SemiBold",
              }}
            >
            One-off
            </Text>
            <Text
              style={{
                fontSize: getResponsiveHeight(13),
                color: "#F1F1F1",
                fontFamily: "Poppins-Italic",
                marginTop: getResponsiveHeight(16),
              }}
            >
              A one-time upload of a photo. No future uploads available for this option.
            </Text>
          </TouchableOpacity>
        </View>
      }



      <SlideUp toggler={() => (populateCreatePage ? closePage() : setShowAddAssetState(''))} padding={true} zIndex={20}>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: getResponsiveHeight(28) }}>
          <SvgButton onPress={() => setEcosnapPhotoNum(null)}>
            <EcoBack />
          </SvgButton>
          <View style={{ marginLeft: getResponsiveWidth(20) }}>
            <Text style={{ ...styles.header }}>
              New Asset - {showAddAssetState.length >= 4 ? showAddAssetState.slice(0, 3) + showAddAssetState.charAt(3).toUpperCase() + showAddAssetState.slice(4) : showAddAssetState}
            </Text>
          </View>
        </View>
        <View>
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
    </>
  );
};

export default AddProjAssets;
