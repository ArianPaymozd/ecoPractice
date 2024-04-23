import { Pressable, Text, TouchableOpacity, View } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { gridArea } from '../../../../../../../layoutHelpers';
import { useUniversalState } from '../../../../../../../Context';
import EcoSnapDropDownArrow from '../../../../../../../ecosnap/assets/icons/EcoSnapDropDownArrow.svg';
import { useGlobalState } from '../../../../../../Context';
import { useEffect, useState } from 'react';
import Project from '../../../../../../components/Project';
import Picker from '../../../../../../../universalComponents/Picker';
import Config from '../../../../../../../Config';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { checkOrg, getProjects } from '../../../../../../helpers/fetchHelpers';
const REACT_APP_ECOSPHERE_SERVER = Config.ECOSPHERE_SERVER;

const ProjectList = ({ useCopyAssetHelpers }) => {
  const {
    userEmail,
    getResponsiveWidth,
    getResponsiveHeight,
    orgs,
    orgCode,
    projects,
    projectID,
    firstName,
    lastName,
    setLogo,
    setOrgCode,
    setOrgs,
    setPopupMsgState,
    setClearPopupState,
    filtered,
    setFiltered,
  } = useUniversalState();

  const {
    projectSortState, setProjectSortState,
    sortedProjects, setSortedProjects,
    renderedProjects, setRenderedProjects,
    projectDropdown, setProjectDropdown,
    orgDropdown, setOrgDropdown,
    expantionMap, setExpantionMap,
    mergeProjectID, setMergeProjectID,
    modalAsset, setModalAsset,
    selectedProject, setSelectedProject,
    modalProjects, setModalProjects,
    modalFiltered, setModalFiltered,
    modalOrgCode, setModalOrgCode,




    projectSortData,



    renderProjects,




    handleSendRequest,
    handleOrgSwitch,
    handleSort,
  } = useCopyAssetHelpers;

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
        Select a project to copy{' '}
        <Text style={{ color: '#F1F1F1', fontFamily: 'Poppins-SemiBold' }}>{modalAsset && modalAsset.stationName}</Text>{' '}
        to. Your original asset will not be affected.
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
      {selectedProject && (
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

export default ProjectList;
