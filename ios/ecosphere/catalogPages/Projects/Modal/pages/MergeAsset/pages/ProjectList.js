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
import SearchPage from '../../../../../../../universalComponents/SearchScreen';
const REACT_APP_ECOSPHERE_SERVER = Config.ECOSPHERE_SERVER;

const ProjectList = ({ useMergeAssetHelpers }) => {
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
    searching, setSearching,




    projectSortData,
    stationSortData,




    renderProjects,
    renderStations,
    renderSearchProjects,




    handleSendRequest,
    handleOrgSwitch,
    handleSelectedProject,
    handleBack,
    handleSort,
    handleStationSort,
  } = useMergeAssetHelpers;



  return (
    <>
      <Text
        style={{
          color: '#CCCCCC',
          fontFamily: 'Poppins-Regular',
          fontSize: getResponsiveHeight(14),
          marginTop: getResponsiveHeight(40),
        }}
      >
        Locate the project with the asset you wish to merge{' '}
        <Text style={{ color: '#F1F1F1', fontFamily: 'Poppins-SemiBold' }}>
          {modalAsset && modalAsset.stationName}
        </Text>
        {' '}into:

      </Text>
      <TouchableOpacity
        onPress={() => setProjectDropdown(true)}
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
          {projectSortData.find((i) => i.value === projectSortState).label}
        </Text>
        <EcoSnapDropDownArrow width={getResponsiveWidth(15)} height={getResponsiveHeight(9)} />
      </TouchableOpacity>
      <ScrollView style={{ height: getResponsiveHeight(332), marginTop: getResponsiveHeight(32) }}>
        <Pressable>{renderedProjects}</Pressable>
      </ScrollView>
    </>
  );
};

export default ProjectList;
