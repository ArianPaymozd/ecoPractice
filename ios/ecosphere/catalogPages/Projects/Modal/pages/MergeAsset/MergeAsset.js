import { Pressable, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { gridArea } from '../../../../../../layoutHelpers';
import { useUniversalState } from '../../../../../../Context';
import EcoRow from '../../../../../assets/icons/EcoRow.svg';
import EcoGrid from '../../../../../assets/icons/EcoGrid.svg';
import EcoSearch from '../../../../../assets/icons/EcoSearch.svg';
import EcoBack from '../../../../../assets/icons/EcoBack.svg';
import EcoSnapDropDownArrow from '../../../../../../ecosnap/assets/icons/EcoSnapDropDownArrow.svg';
import { useGlobalState } from '../../../../../Context';
import { useEffect, useState } from 'react';
import Project from '../../../../../components/Project';
import Picker from '../../../../../../universalComponents/Picker';
import SubProject from '../../../../../components/SubProject';
import Config from '../../../../../../Config';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { checkOrg, getProjects } from '../../../../../helpers/fetchHelpers';
import useMergeAssetHelpers from './useMergeAssetHelpers';
import ProjectList from './pages/ProjectList';
import StationList from './pages/StationList';
import SearchPage from '../../../../../../universalComponents/SearchScreen';
const REACT_APP_ECOSPHERE_SERVER = Config.ECOSPHERE_SERVER;

const MergeAsset = ({ toggler }) => {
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

  const helpers = useMergeAssetHelpers(toggler);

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




    handleSendRequest,
    handleOrgSwitch,
    handleSelectedProject,
    handleBack,
    handleSort,
    handleStationSort,
  } = helpers;

  return (
    <>
      <View
        style={{ ...gridArea(844, 9, [0, 0, 844, 9]), backgroundColor: 'rgba(0, 0, 0, 0.83)', zIndex: 15 }}
      />
      <View
        style={{
          ...gridArea(844, 9, [64, 0, 844, 9]),
          backgroundColor: '#1E1E1E',
          paddingHorizontal: getResponsiveWidth(16),
          borderTopRightRadius: 24,
          borderTopLeftRadius: 24,
          zIndex: 15,
        }}
      >
        <View
          style={{
            marginTop: getResponsiveHeight(32),
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <View style={{ flexDirection: 'row' }}>
            <TouchableOpacity
              onPress={() => {
                handleBack();
              }}
              style={{ width: getResponsiveWidth(29), justifyContent: 'center', alignItems: 'flex-start' }}
            >
              <EcoBack width={getResponsiveWidth(12)} height={getResponsiveHeight(21)} />
            </TouchableOpacity>
            <Text style={{ fontFamily: 'Poppins-SemiBold', fontSize: getResponsiveHeight(19), color: '#F1F1F1' }}>
              Merge Asset
            </Text>
          </View>
          <View style={{ flexDirection: 'row' }}>
            <TouchableOpacity
              onPress={() => {
                setListView(!listView);
                renderProjects(sortedProjects, projectSortState, !listView);
              }}
              style={{ marginRight: getResponsiveWidth(20) }}
            >
              {!listView &&
                <EcoRow width={getResponsiveWidth(21)} height={getResponsiveHeight(21)} />
              }
              {listView && 
                <EcoGrid width={getResponsiveWidth(21)} height={getResponsiveHeight(21)} />
              }
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => setSearching(true)}
            >
              <EcoSearch width={getResponsiveWidth(21)} height={getResponsiveHeight(21)} />
            </TouchableOpacity>
          </View>
        </View>
        {!mergeProjectID && (
          <TouchableOpacity
            onPress={() => setOrgDropdown(true)}
            style={{
              flexDirection: 'row',
              justifyContent: 'flex-center',
              alignItems: 'center',
              width: getResponsiveWidth(115),
              marginLeft: getResponsiveWidth(29),
              marginTop: getResponsiveHeight(12),
            }}
          >
            <Text
              style={{
                color: '#CCCCCC',
                fontFamily: 'Poppins-SemiBold',
                fontSize: getResponsiveHeight(14),
                marginRight: getResponsiveWidth(10),
              }}
            >
              {orgs.find((org) => org.orgCode === modalOrgCode).orgName}
            </Text>
            <EcoSnapDropDownArrow width={getResponsiveWidth(14)} height={getResponsiveHeight(8)} />
          </TouchableOpacity>
        )}
        {!mergeProjectID && 
          <ProjectList useMergeAssetHelpers={helpers} /> 
        }
        {mergeProjectID &&  
          <StationList useMergeAssetHelpers={helpers} />
        }
      </View>

      {searching && !mergeProjectID && 
        <SearchPage fullList={projects} setFilteredList={setModalFiltered} searchParams={['projectName']} zIndex={20} toggler={() => setSearching(false)}>
          {renderedProjects}
        </SearchPage>
      }
      {searching && mergeProjectID && 
        <SearchPage fullList={projectStations} setFilteredList={setFilteredStations} searchParams={['stationName']} zIndex={20} toggler={() => setSearching(false)}>
          {renderStations()}
        </SearchPage>
      }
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
            zIndex: 9999,
          }}
        >
          <Text style={{ fontFamily: 'Poppins-SemiBold', fontSize: getResponsiveHeight(16), color: '#F1F1F1' }}>
            Confirm
          </Text>
        </TouchableOpacity>
      )}
      {projectDropdown && (
        <Picker
          toggler={setProjectDropdown}
          set={handleSort}
          selected={projectSortState}
          name='Sorting - Projects'
          items={projectSortData}
        />
      )}
      {stationDropdown && (
        <Picker
          toggler={setStationDropdown}
          set={handleStationSort}
          selected={stationSortState}
          name='Sorting - Stations'
          items={stationSortData}
        />
      )}
      {orgDropdown && (
        <Picker
          set={handleOrgSwitch}
          name='Switch Organization'
          items={orgs.map((org) => {
            return { label: org.orgName, value: org.orgCode };
          })}
          selected={modalOrgCode}
          toggler={setOrgDropdown}
        />
      )}
    </>
  );
};

export default MergeAsset;
