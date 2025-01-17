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
            width: getResponsiveWidth(358),
            height: getResponsiveHeight(150),
            backgroundColor: "rgba(90, 90, 90,0.62)",
            marginBottom: getResponsiveHeight(12),
            borderRadius: 7,
            padding: getResponsiveHeight(16),
            flexDirection: 'row',
          }}
        >
          {!doc.image && <View 
            style={{
              width: getResponsiveWidth(91),
              height: getResponsiveHeight(111),
              backgroundColor: '#F1F1F1',
            }}
          />}
            {doc.image && <Image
              style={{
                width: getResponsiveWidth(91),
                height: getResponsiveHeight(111),
              }}
              source={{uri: doc.image}}
            />}
            <View
              style={{
                marginLeft: getResponsiveWidth(16),
                justifyContent: 'space-between',
              }}
            >
            <View>
              <Text
                numberOfLines={2}
                style={{
                  fontFamily: 'Poppins-Medium',
                  color: '#f1f1f1',
                  fontSize: getResponsiveHeight(13.5),
                  maxWidth: getResponsiveWidth(217),
                }}
              >
                {doc.formName}
              </Text>
              <Text
                numberOfLines={1}
                style={{
                  fontFamily: 'Poppins-Medium',
                  color: '#CCCCCC',
                  fontSize: getResponsiveHeight(11),
                  marginTop: getResponsiveHeight(8),
                  maxWidth: getResponsiveWidth(217),
                }}
              >
                Submitted by {survey.userName}
              </Text>
            </View>
              <Text style={{
                fontFamily: 'Poppins-SemiBold',
                color: '#7DA632',
                fontSize: getResponsiveHeight(12),
              }}>
                Submitted on: {timeConverter(survey.completedOn).date}
              </Text>
          </View>
        </TouchableOpacity>
      );
    })
  };
  
  export default ResponseList;
  