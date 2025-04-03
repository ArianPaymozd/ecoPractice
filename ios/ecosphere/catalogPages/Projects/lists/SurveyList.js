import { Button, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View, Pressable, Image } from 'react-native';
import { useGlobalState } from '../../../Context';
import { gridArea } from '../../../../layoutHelpers';
import { useEffect, useState } from 'react';
import Fuse from 'fuse.js';
import Project from '../../../components/Project';
import SubProject from '../../../components/SubProject';
import { useUniversalState } from '../../../../Context';
import OneOffStation from '../components/OneOffStation';
import { useDispatch } from 'react-redux';
import { replaceAppState } from '../../../../slices/globalValuesSlice';
import { replaceDocID, replaceDocsSurveyVersion, replaceDocUserState } from '../../../../slices/globalDataSlice';


const SurveyList = ({useProjectHelpers}) => {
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
    sortedSurveys,
    sortedResponses,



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


  return filteredSurveys.filter((project) => 
    project.archived !== true
    && project.userEmail === userEmail
  ).map((survey, idx) => {
    // return projectSurveys.filter((project) => showAsset(project)).map((survey, idx) => {
  //return sortedSurveys.map((survey, idx) => {
    const doc = projectDocs.find(i => i.formID === survey.formID)
    if (!doc || doc === undefined) return null;
    
    return (
      Date.now() / 1000 > survey.dueOn ? (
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
        {doc.image && 
          <>
            <Image
              style={{
                width: isTablet ? getResponsiveTabletWidth(93) : getResponsiveWidth(91),
                height: isTablet ? getResponsiveTabletHeight(120) : getResponsiveHeight(111),
              }}
              source={{uri: doc.image}}
            />
            <View style={{
              backgroundColor: "rgba(90, 90, 90, 0.32)",
              width: isTablet ? getResponsiveTabletWidth(93) : getResponsiveWidth(91),
              height: isTablet ? getResponsiveTabletHeight(120) : getResponsiveHeight(111),
              position: "absolute",
              left: 16,
              top: 16,
            }}/>
          </>
        }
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
                color: '#848484',
                fontSize: isTablet ? getResponsiveTabletHeight(15) : getResponsiveHeight(13.5),
                maxWidth: isTablet ? getResponsiveTabletWidth(207) : getResponsiveWidth(326),
              }}
            >
              {doc.formName}
            </Text>
            <Text
              numberOfLines={1}
              style={{
                fontFamily: 'Poppins-Medium',
                color: '#848484',
                fontSize: isTablet ? getResponsiveTabletHeight(13) : getResponsiveHeight(11),
                marginTop: isTablet ? getResponsiveTabletHeight(8) : getResponsiveHeight(8),
                maxWidth: isTablet ? getResponsiveTabletWidth(207) : getResponsiveWidth(326),
              }}
            >
              Created by {doc.userName}
            </Text>
          </View>
          <View> 
            <Text
              style={{
                fontFamily: 'Poppins-Bold',
                color: '#CF6679',
                fontSize: isTablet ? getResponsiveTabletHeight(13) : getResponsiveHeight(12),
              }}
            >
              Past Due: {timeConverter(survey.dueOn).date}
            </Text>
            {survey.completed !== true && 
              <Text style={{
                fontFamily: 'Poppins-Medium',
                color: '#848484',
                fontSize: isTablet ? getResponsiveTabletHeight(12) : getResponsiveHeight(11),
                marginTop:isTablet ? getResponsiveTabletHeight(4) : getResponsiveHeight(4),
              }}>
                {
                  survey.answeredQuestions === undefined || survey.totalQuestions === undefined ?
                  `Not started`
                  :
                  `Progress: ${survey.answeredQuestions} of ${survey.totalQuestions}`
                }
              </Text>
            }
          </View>
        </View>
      </TouchableOpacity>
      ) : (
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
              {/* <Text
                style={{
                  fontFamily: 'Poppins-Medium',
                  color: '#CCCCCC',
                  fontSize: getResponsiveHeight(12),
                  marginTop: getResponsiveHeight(8),
                }}
              >
                Version #: {survey.versionNumber}
              </Text> */}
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
                Created by {doc.userName}
              </Text>
            </View>
            <View>
              {
                Date.now() / 1000 < survey.dueOn && survey.completed !== true && 
                  <Text
                  style={{
                    fontFamily: 'Poppins-SemiBold',
                    color: '#f1f1f1',
                    fontSize: isTablet ? getResponsiveTabletHeight(13) : getResponsiveHeight(12),
                  }}
                >
                  Due: {timeConverter(survey.dueOn).date}
                </Text>
              }
              {
                Date.now() / 1000 > survey.dueOn && 
                  <Text
                  style={{
                    fontFamily: 'Poppins-SemiBold',
                    color: '#CF6679',
                    fontSize: isTablet ? getResponsiveTabletHeight(13) : getResponsiveHeight(12),
                  }}
                >
                  Past Due: {timeConverter(survey.dueOn).date}
                </Text>
              }
              {
                Date.now() / 1000 < survey.dueOn && survey.completed === true && 
                  <Text
                  style={{
                    fontFamily: 'Poppins-SemiBold',
                    color: '#7DA632',
                    fontSize: isTablet ? getResponsiveTabletHeight(13) : getResponsiveHeight(12),
                  }}
                >
                  Submitted: {timeConverter(survey.completedOn).date}
                </Text>
              }
              {survey.completed !== true && 
                <Text style={{
                  fontFamily: survey.answeredQuestions === undefined || survey.totalQuestions === undefined ? 'Poppins-Italic' : 'Poppins-Medium',
                  color: '#CCCCCC',
                  fontSize: isTablet ? getResponsiveTabletHeight(12) : getResponsiveHeight(11),
                  marginTop: isTablet ? getResponsiveTabletHeight(4) : getResponsiveHeight(4),
                }}>
                  {
                    survey.answeredQuestions === undefined || survey.totalQuestions === undefined ?
                    `Not started`
                    :
                    `Progress: ${survey.answeredQuestions} of ${survey.totalQuestions}`
                  }
                </Text>
              }
              {survey.completed === true && 
                <Text style={{
                  fontFamily: 'Poppins-Italic',
                  color: '#CCCCCC',
                  fontSize: isTablet ? getResponsiveTabletHeight(4) : getResponsiveHeight(11),
                  marginTop: isTablet ?  getResponsiveTabletHeight(4) : getResponsiveHeight(4),
                }}>
                  * Can be edited until: {timeConverter(survey.dueOn).date}
                </Text>
              }
            </View>
          </View>
        </TouchableOpacity>
      )
    );
  })
};


export default SurveyList;
