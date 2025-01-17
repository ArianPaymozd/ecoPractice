import { Button, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View, Pressable } from 'react-native';
import { useGlobalState } from '../../../Context';
import { gridArea } from '../../../../layoutHelpers';
import { useDispatch } from "react-redux"
import { useEffect, useState } from 'react';
import Fuse from 'fuse.js';
import Project from '../../../components/Project';
import SubProject from '../../../components/SubProject';
import AppPageItem from '../../../components/AppPageItem';
import { useUniversalState } from '../../../../Context';

import EcoMore from '../../../assets/icons/EcoMore.svg';
import EcoBack from '../../../assets/icons/EcoBack.svg';
import SvgButton from '../../../../ecoUI/SvgButton';
import { replaceProjectID } from '../../../../slices/globalDataSlice';

const AppPage = ({useProjectHelpers}) => {
  const {
    setFilteredAAs,
    filteredAAs,
    filteredStations,
    setFilteredStations,
    projectStations,
    setShowCreatePage,
    selectedApp,
    setSelectedApp,
    searching,
    setSearching,
    isModalVisible,
    setIsModalVisible,
    setModalProjectID,
    setPopulateCreatePage,
    setShowMainNav,
    listView,
    setListView,
    setProjectStations,
    projectDocs,
  } = useGlobalState();
  const {
    orgs,
    orgCode,
    projects,
    filtered,
    deviceWidth,
    deviceHeight,
    projectID,
    getResponsiveWidth,
    getResponsiveHeight,
    userEmail,
    stationData,
    userRole,
    isTablet, 
    getResponsiveTabletWidth, 
    getResponsiveTabletHeight,
  } = useUniversalState();

  const {
    openDropdown, setOpenDropdown,
    sortState, setSortState,
    aaSortState, setAASortState,
    sortedAAs, setSortedAAs,
    sortedProjects, setSortedProjects,
    renderedProjects, setRenderedProjects,
    projectSearch, setProjectSearch,
    stationSearch, setStationSearch,
    expantionMap, setExpantionMap,
    searchFocusState, setSearchFocusState,



    fuseOptions,
    fuseProject,
    fuseStation,
    projectHeight,
    projectWidth,
    projectVerticalMargin,




    renderProjects,




    handleProjectSearch,
    handleStationSearch,
    handleSort,
    handleAASort,
    handleToggleDropdown,



    
    styles,
  } = useProjectHelpers;

  const dispatch = useDispatch();

  return (
    <View style={{ 
      ...gridArea(844, 9, [0, 0, 844, 9]), 
      zIndex: 6, 
      ...styles.backgroundC 
    }}>
      <View style={{
        paddingHorizontal: isTablet ? getResponsiveTabletWidth(24) : getResponsiveWidth(16),
      }}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: isTablet ? getResponsiveTabletHeight(60) : getResponsiveHeight(72),
          }}
        >
          <View style={{
            flexDirection: 'row',
            alignItems: 'center',
          }}>
            <SvgButton
              onPress={() => {
                //setProjectID('');
                dispatch(replaceProjectID(''));
              }}
              style={{ 
                justifyContent: 'center', 
                alignItems: 'center' 
              }}
              hitSlop={getResponsiveHeight(15)}
            >
              <EcoBack />
            </SvgButton>
            {isTablet &&
              <Text 
                numberOfLines={1} 
                style={{ 
                  ...styles.header2, 
                  width: isTablet ? getResponsiveTabletWidth(640) : getResponsiveWidth(358),
                  marginLeft: getResponsiveTabletWidth(24),
                }}
              >
                {filtered.filter((project) => project.projectID === projectID)[0].projectName}
              </Text>
            }
          </View>
          <SvgButton
            onPress={() => {
              setIsModalVisible(!isModalVisible);
              setModalProjectID(projectID);
              setShowMainNav(false);
            }}
            hitSlop={getResponsiveHeight(15)}
            style={{ justifyContent: 'center', alignItems: 'center' }}
          >
            <EcoMore 
              height={isTablet ? getResponsiveTabletHeight(23) : getResponsiveHeight(21)}
              width={isTablet ? getResponsiveTabletWidth(5) : getResponsiveWidth(3)}
            />
          </SvgButton>
        </View>

        <View style={{ 
          marginTop: isTablet ? getResponsiveTabletHeight(0) : getResponsiveHeight(16),
        }}>
          {projectID.length > 0 && filtered.length > 0 && !isTablet &&
            <Text numberOfLines={1} style={{ ...styles.header2, width: getResponsiveWidth(358) }}>
              {filtered.filter((project) => project.projectID === projectID)[0].projectName}
            </Text>
          }
        </View>

        <View style={{ 
          //...gridArea(844, 9, [213, 1, 331, 8]), 
          flexDirection: 'row', 
          justifyContent: 'space-between', 
          marginTop: isTablet ? getResponsiveTabletHeight(68) : getResponsiveHeight(40),
        }}>
          <AppPageItem locked={true} app='ecoscan' appName='ecoScan' assetObj={filteredAAs} appColor='#A9C7E1' />
          <AppPageItem
            locked={userRole[`assignedUser_ecoSnap`] !== true}
            app='ecosnap'
            appName='ecoSnap'
            assetObj={filteredStations}
            appColor='#BFACE4'
          />
        </View>
        <View
          style={{
            //...gridArea(844, 9, [355, 1, 473, 8]),
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginTop: isTablet ? getResponsiveTabletHeight(28) : getResponsiveHeight(24),
          }}
        >
          <AppPageItem
            locked={userRole[`assignedUser_ecoDocs`] !== true}
            app='ecodocs'
            appName='ecoDocs'
            assetObj={projectDocs}
            appColor='#DCC38C'
          />
        </View>
      </View>
    </View>
  );
};


export default AppPage;
