import React, { useState } from 'react';
import { useGlobalState } from '../../../../../Context';
import {  Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useUniversalState } from '../../../../../../Context';
import { gridArea } from '../../../../../../layoutHelpers';

import EcoBack from '../../../../../assets/icons/EcoBack.svg';
import SlideUp from '../../../../../../universalComponents/SlideUp';
import SvgButton from '../../../../../../ecoUI/SvgButton';
import EcoButton from '../../../../../../ecoUI/EcoButton';
import PopupInputVer from '../../../../../../ecoUI/PopupInputVer';
import Popup from '../../../../../../ecoUI/Popup';
import { useDispatch } from 'react-redux';
import { replacePopupMsg, triggerPopupMsgClear } from '../../../../../../slices/globalValuesSlice';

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
    isTablet,
    getResponsiveTabletHeight,
    getResponsiveTabletWidth,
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

  const dispatch = useDispatch();


  return (
    <>
      {showAddAssetState === "ecosnap" && !ecosnapPhotoNum && !isTablet? 
      <View 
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

        :

        isTablet && showAddAssetState === "ecosnap" && !ecosnapPhotoNum ?
          <Popup
            title='What type of pictures are you taking today?'
            //subtext={`Select an option:\n\n* Please note that the option you choose cannot be changed for future uploads to the same file.`}
            width={534}
            closeButton={true}
            closeHandler={() => {
              populateCreatePage ? closePage() : setShowAddAssetState('')
            }}
         >
          <Text style={{
            marginTop: getResponsiveTabletHeight(-16),
            fontSize: getResponsiveTabletHeight(15),
            fontFamily: 'Poppins-Italic',
            color: '#f1f1f1',
          }}>
            Select an option:
          </Text>
          <Text style={{
            marginTop: getResponsiveTabletHeight(12),
            fontSize: getResponsiveTabletHeight(14),
            fontFamily: 'Poppins-Italic',
            color: '#f1f1f1',
          }}>
            * Please note that the option you choose cannot be changed for future uploads to the same file. 
          </Text>

          <View style={{
            borderBottomWidth: 1, 
            borderColor: 'rgba(204, 204, 204, 0.6)', 
            paddingVertical: getResponsiveTabletHeight(12),
          }}/>

          <View style={{
            flexDirection: 'row',
            flexWrap: 'wrap',
            marginTop: getResponsiveTabletHeight(28),
            justifyContent: 'space-between'
          }}>
            <TouchableOpacity
              onPress={() => {
                setEcosnapPhotoNum(8);         
              }}
              style={{
                width: getResponsiveTabletWidth(231),
                height: getResponsiveTabletHeight(111),
                borderWidth: 1.75,
                borderColor: "#98C93C",
                borderRadius: 5,
                padding: getResponsiveTabletHeight(16),
                justifyContent: 'center'
              }}
            >
              <Text
                style={{
                  fontSize: getResponsiveTabletHeight(15),
                  color: "#F1F1F1",
                  fontFamily: "Poppins-SemiBold",
                }}
              >
                8 Photos
              </Text>
              <Text
                style={{
                  fontSize: getResponsiveTabletHeight(14),
                  color: "#F1F1F1",
                  fontFamily: "Poppins-Italic",
                  marginTop: getResponsiveTabletHeight(16),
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
                width: getResponsiveTabletWidth(231),
                height: getResponsiveTabletHeight(111),
                borderWidth: 1.75,
                borderColor: "#91C5B7",
                borderRadius: 5,
                padding: getResponsiveTabletHeight(16),
                justifyContent: 'center'
              }}
            >
              <Text
                style={{
                  fontSize: getResponsiveTabletHeight(15),
                  color: "#F1F1F1",
                  fontFamily: "Poppins-SemiBold",
                }}
              >
                4 Photos
              </Text>
              <Text
                style={{
                  fontSize: getResponsiveTabletHeight(14),
                  color: "#F1F1F1",
                  fontFamily: "Poppins-Italic",
                  marginTop: getResponsiveTabletHeight(36),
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
                width: getResponsiveTabletWidth(231),
                height: getResponsiveTabletHeight(111),
                borderWidth: 1.75,
                borderColor: "#93DDFF",
                borderRadius: 5,
                padding: getResponsiveTabletHeight(16),
                justifyContent: 'center',
                marginTop: getResponsiveTabletHeight(24),
              }}
            >
              <Text
                style={{
                  fontSize: getResponsiveTabletHeight(15),
                  color: "#F1F1F1",
                  fontFamily: "Poppins-SemiBold",
                }}
              >
                1 Photo
              </Text>
              <Text
                style={{
                  fontSize: getResponsiveTabletHeight(14),
                  color: "#F1F1F1",
                  fontFamily: "Poppins-Italic",
                  marginTop: getResponsiveTabletHeight(36),
                }}
              >
                Covers any bearing angle
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                handleCreateOneOffStation(1);      
              }}
              style={{
                width: getResponsiveTabletWidth(231),
                height: getResponsiveTabletHeight(111),
                borderWidth: 1.75,
                borderColor: "#8BC7FF",
                borderRadius: 5,
                padding: getResponsiveTabletHeight(16),
                justifyContent: 'center',
                marginTop: getResponsiveTabletHeight(24),
              }}
            >
              <Text
                style={{
                  fontSize: getResponsiveTabletHeight(15),
                  color: "#F1F1F1",
                  fontFamily: "Poppins-SemiBold",
                }}
              >
                One-off
              </Text>
              <Text
                style={{
                  fontSize: getResponsiveTabletHeight(12),
                  color: "#F1F1F1",
                  fontFamily: "Poppins-Italic",
                  marginTop: getResponsiveTabletHeight(8),
                }}
              >
                A one-time upload of a photo. No future uploads available for this option.
              </Text>
            </TouchableOpacity>
          </View>

          </Popup>
        :

        <PopupInputVer
          title='New Data Entry'
          subtext='Please enter a name for your new data entry.'
          inputTitle='Data Name'
          placeholder={'Enter data name'}
          value={name}
          onChangeText={setName}
        >
          <View style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
          }}>
            <EcoButton
              subtext='Cancel'
              borderColor='#707070'
              border={true}
              onPress={() => {
                closePage();
              }}
            />
            <EcoButton
              subtext='Create'
              color= {name.length ? '#76B1CC' : '#3F3F3F'}
              textColor={name.length ? '#f1f1f1' : '#727272'}
              disabled={!name.length}
              onPress={() => {
                handleCreateAsset();
                dispatch(replacePopupMsg({ message: `${name} has been created.`, success: true }));
                dispatch(triggerPopupMsgClear());
              }}
            />
          </View>
        </PopupInputVer>
      }
    </>
  );
};

export default AddProjAssets;
