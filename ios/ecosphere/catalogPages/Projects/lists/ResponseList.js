import { Image, ScrollView, Text, TouchableOpacity, View, } from 'react-native';
import { useGlobalState } from '../../../Context';
import { useUniversalState } from '../../../../Context';
import { useDispatch } from 'react-redux';
import { replaceAppState } from '../../../../slices/globalValuesSlice';
import { replaceDocID, replaceDocsSurveyVersion, replaceDocUserState } from '../../../../slices/globalDataSlice';

const ResponseList = ({useProjectHelpers}) => {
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
    setShowAddAssetState, 
    projectDocs,
    projectSurveys,
    filteredSurveys,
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
    permissions,
    timeConverter,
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
    showAsset,




    handleProjectSearch,
    handleStationSearch,
    handleSort,
    handleAASort,
    handleToggleDropdown,



    
    styles,
  } = useProjectHelpers;

  const dispatch = useDispatch();

  
    return filteredSurveys.filter((project) => showAsset(project) && project.completed === true).map((survey, idx) => {
      const doc = projectDocs.find(i => i.formID === survey.formID)
      if (!doc || doc === undefined) return null;
      return (
        <TouchableOpacity
          key={idx}
          onPress={() => {dispatch(replaceDocID(doc.formID)); dispatch(replaceDocUserState("consumer")); dispatch(replaceAppState(2)); dispatch(replaceDocsSurveyVersion(survey.surveyID))}}
          style={{
            width: isTablet ? getResponsiveTabletWidth(348) : getResponsiveWidth(358),
            height: isTablet ? getResponsiveTabletHeight(152) : getResponsiveHeight(150),
            backgroundColor: "rgba(90, 90, 90,0.62)",
            marginBottom: isTablet ? getResponsiveTabletHeight(16) : getResponsiveHeight(12),
            borderRadius: 5,
            padding: isTablet ? getResponsiveTabletHeight(16) : getResponsiveHeight(16),
            flexDirection: 'row',
          }}
        >
          {!doc.image && <View 
            style={{
              width: isTablet ? getResponsiveTabletWidth(93) : getResponsiveWidth(91),
              height: isTablet ? getResponsiveTabletHeight(120) : getResponsiveHeight(111),
              backgroundColor: '#afafaf',
            }}
          />}
            {doc.image && <Image
              style={{
                width: isTablet ? getResponsiveTabletWidth(93) : getResponsiveWidth(91),
                height: isTablet ? getResponsiveTabletHeight(120) : getResponsiveHeight(111),
              }}
              source={{uri: doc.image}}
            />}
            <View
              style={{
                marginLeft: isTablet ? getResponsiveTabletWidth(16) : getResponsiveWidth(16),
                justifyContent: 'space-between',
              }}
            >
            <View>
              <Text
                numberOfLines={2}
                style={{
                  fontFamily: 'Poppins-Medium',
                  color: '#f1f1f1',
                  fontSize: isTablet ? getResponsiveTabletHeight(15) : getResponsiveHeight(13.5),
                  maxWidth: isTablet ? getResponsiveTabletWidth(186) : getResponsiveWidth(197),
                }}
              >
                {doc.formName}
              </Text>
              <Text
                numberOfLines={1}
                style={{
                  fontFamily: 'Poppins-Medium',
                  color: '#CCCCCC',
                  fontSize: isTablet ? getResponsiveTabletHeight(13) : getResponsiveHeight(11),
                  marginTop: isTablet ? getResponsiveTabletHeight(8) : getResponsiveHeight(8),
                  maxWidth: isTablet ? getResponsiveTabletWidth(207) : getResponsiveWidth(217),
                }}
              >
                Submitted by {survey.userName}
              </Text>
            </View>
              <Text style={{
                fontFamily: 'Poppins-SemiBold',
                color: '#7DA632',
                fontSize: isTablet ? getResponsiveTabletHeight(13) : getResponsiveHeight(12),
              }}>
                Submitted on: {timeConverter(survey.completedOn).date}
              </Text>
          </View>
        </TouchableOpacity>
      );
    })
  };
  
  export default ResponseList;
  