import { Pressable, Text, TouchableOpacity, View } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { gridArea } from '../../../../../../../layoutHelpers';
import { useUniversalState } from '../../../../../../../Context';
import EcoRow from '../../../../../../assets/icons/EcoRow.svg';
import EcoGrid from '../../../../../../assets/icons/EcoGrid.svg';
import EcoSearch from '../../../../../../assets/icons/EcoSearch.svg';
import EcoBack from '../../../../../../assets/icons/EcoBack.svg';
import EcoSnapDropDownArrow from '../../../../../../../ecosnap/assets/icons/EcoSnapDropDownArrow.svg';
import { useGlobalState } from '../../../../../../Context';
import { useEffect, useState } from 'react';
import Project from '../../../../../../components/Project';
import Picker from '../../../../../../../universalComponents/Picker';
import SubProject from '../../../../../../components/SubProject';
import Config from '../../../../../../../Config';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { checkOrg, getProjects } from '../../../../../../helpers/fetchHelpers';
const REACT_APP_ECOSPHERE_SERVER = Config.ECOSPHERE_SERVER;

const StationList = ({ useMergeAssetHelpers }) => {
  const {
    userEmail,
    getResponsiveWidth,
    getResponsiveHeight,
    orgs,
    orgCode,
    projects,
    projectID,
    setBuffering,
    firstName,
    lastName,
    setOrgCode,
    setOrgs,
    setLogo,
    setPopupMsgState,
    setClearPopupState,
    filtered,
    setFiltered,
  } = useUniversalState();
  const {
    listView,
    setListView,
    modalProjectID,
    projectStations,
    filteredStations,
    setFilteredStations,
    getProjectStations,
    setHasRequest,
  } = useGlobalState();


  const {
    projectSortState, setProjectSortState,
    stationSortState, setStationSortState,
    sortedProjects, setSortedProjects,
    sortedStations, setSortedStations,
    renderedProjects, setRenderedProjects,
    projectDropdown, setProjectDropdown,
    stationDropdown, setStationDropdown,
    orgDropdown, setOrgDropdown,
    expantionMap, setExpantionMap,
    mergeProjectID, setMergeProjectID,
    modalAsset, setModalAsset,
    selectedAsset, setSelectedAsset,
    modalProjects, setModalProjects,
    modalFiltered, setModalFiltered,
    modalOrgCode, setModalOrgCode,




    projectSortData,
    stationSortData,




    renderProjects,
    renderStations,




    handleSendRequest,
    handleOrgSwitch,
    handleSelectedProject,
    handleBack,
    handleSort,
    handleStationSort,
  } = useMergeAssetHelpers;



  return (
    <>
      <View style={{ height: getResponsiveHeight(1), backgroundColor: '#CCCCCC', marginTop: getResponsiveHeight(16), opacity: 0.6 }} />
      <Text
        style={{
          fontFamily: 'Poppins-SemiBold',
          fontSize: getResponsiveHeight(16),
          color: '#F1F1F1',
          marginTop: getResponsiveHeight(24),
        }}
      >
        {mergeProjectID &&  modalProjects.length > 0 &&
          modalProjects.find((project) => project.projectID === mergeProjectID).projectName
        }
      </Text>
      <Text
        style={{
          color: '#CCCCCC',
          fontFamily: 'Poppins-Regular',
          fontSize: getResponsiveHeight(14),
          marginTop: getResponsiveHeight(32),
        }}
      >
        Locate and confirm the asset you wish to merge into{' '}
        <Text style={{ color: '#F1F1F1', fontFamily: 'Poppins-SemiBold' }}>
          {modalAsset && modalAsset.stationName}:
        </Text>
      </Text>
      <TouchableOpacity
        onPress={() => setStationDropdown(true)}
        style={{
          height: getResponsiveHeight(46),
          borderRadius: 6,
          borderWidth: 1,
          borderColor: '#696969',
          backgroundColor: '#0D0D0D',
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingHorizontal: getResponsiveWidth(16),
          marginTop: getResponsiveHeight(20),
        }}
      >
        <Text
          style={{
            color: '#F1F1F1',
            fontFamily: 'Poppins-Regular',
            fontSize: getResponsiveHeight(14),
            marginRight: getResponsiveWidth(10),
          }}
        >
          {stationSortData.find((i) => i.value === stationSortState).label}
        </Text>
        <EcoSnapDropDownArrow width={getResponsiveWidth(15)} height={getResponsiveHeight(9)} />
      </TouchableOpacity>
      <ScrollView style={{ height: getResponsiveHeight(332), marginTop: getResponsiveHeight(32) }}>
        <Pressable style={{ flexWrap: 'wrap', flexDirection: 'row' }}>
          {renderStations()}
          <View style={{ height: getResponsiveHeight(88), width: getResponsiveWidth(1) }} />
        </Pressable>
      </ScrollView>
      {selectedAsset && (
        <TouchableOpacity
          onPress={() => {
            handleSendRequest();
          }}
          style={{
            position: 'absolute',
            bottom: getResponsiveHeight(36),
            borderRadius: 29,
            backgroundColor: '#76B1CC',
            justifyContent: 'center',
            alignItems: 'center',
            height: getResponsiveHeight(52),
            width: getResponsiveWidth(358),
            left: getResponsiveWidth(16),
          }}
        >
          <Text style={{ fontFamily: 'Poppins-SemiBold', fontSize: getResponsiveHeight(16), color: '#F1F1F1' }}>
            Confirm
          </Text>
        </TouchableOpacity>
      )}
    </>
  );
};

export default StationList;
