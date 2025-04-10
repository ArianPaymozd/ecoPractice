import { Button, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View, Pressable, Image, ImageBackground } from 'react-native';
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
import NoiseTexture from '../../../assets/NoiseTexture.png';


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
        <View
          key={idx}
          //onPress={() => {dispatch(replaceDocID(doc.formID)); dispatch(replaceDocUserState("consumer")); dispatch(replaceAppState(2)); dispatch(replaceDocsSurveyVersion(survey.surveyID))}}
          style={{
            width: isTablet ? getResponsiveTabletWidth(348) : getResponsiveWidth(358),
            height: isTablet ? getResponsiveTabletHeight(152) : getResponsiveHeight(116),
            backgroundColor: "#424242",
            marginBottom: isTablet ? getResponsiveTabletHeight(16) : getResponsiveHeight(8),
            borderRadius: 3,
            padding: isTablet ? getResponsiveTabletHeight(16) : getResponsiveHeight(16),
            flexDirection: 'row',
        }}
      >
        {!doc.image && <View 
          style={{
            width: isTablet ? getResponsiveTabletWidth(93) : getResponsiveWidth(65),
            height: isTablet ? getResponsiveTabletHeight(120) : getResponsiveHeight(84),
            backgroundColor: '#f1f1f1',
          }}
        />}
        {doc.image && 
          <>
            <Image
              style={{
                width: isTablet ? getResponsiveTabletWidth(93) : getResponsiveWidth(65),
                height: isTablet ? getResponsiveTabletHeight(120) : getResponsiveHeight(84),
              }}
              source={{uri: doc.image}}
            />
            <View style={{
              backgroundColor: "rgba(90, 90, 90, 0.32)",
              width: isTablet ? getResponsiveTabletWidth(93) : getResponsiveWidth(65),
              height: isTablet ? getResponsiveTabletHeight(120) : getResponsiveHeight(84),
              position: "absolute",
              left: 16,
              top: 16,
            }}/>
          </>
        }
        <View
          style={{
            marginLeft: isTablet ? getResponsiveTabletWidth(16) : getResponsiveWidth(12),
            justifyContent: 'space-between',
          }}
        >
          <View>
            <Text
              numberOfLines={2}
              style={{
                fontFamily: 'Poppins-SemiBold',
                color: '#9a9a9a',
                fontSize: isTablet ? getResponsiveTabletHeight(15) : getResponsiveHeight(14),
                maxWidth: isTablet ? getResponsiveTabletWidth(207) : getResponsiveWidth(248),
              }}
            >
              {doc.formName}
            </Text>
            <Text
              style={{
                fontFamily: 'Poppins-Medium',
                color: '#CF6679',
                fontSize: isTablet ? getResponsiveTabletHeight(13) : getResponsiveHeight(12),
                marginTop: isTablet ? getResponsiveTabletHeight(8) : getResponsiveHeight(4),
              }}
            >
              Past Due: {timeConverter(survey.dueOn).date}
            </Text>
          </View>
          <View>
            <View style={{
              alignItems: 'center',
              justifyContent: 'space-between',
              flexDirection: 'row',
            }}>
              <View style={{
                width: isTablet ? getResponsiveTabletWidth(93) :getResponsiveWidth(219),
                backgroundColor: '#222222',
                borderWidth: 0.5,
                borderColor: '#9a9a9a',
                borderRadius: 9999,
                height: isTablet ? getResponsiveTabletHeight(8) : getResponsiveHeight(6),
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}>
                <View style={{
                  backgroundColor: '#76b1cc',
                  borderWidth: 0.5,
                  borderColor: '#9a9a9a',
                  height: isTablet ? getResponsiveTabletHeight(8) : getResponsiveHeight(6),
                  flexDirection: 'row',
                  width: isTablet 
                    ? getResponsiveTabletWidth(93) 
                    : (survey.requiredQuestions > 0 && survey.optionalQuestions >= 0 && survey.answeredRequired > 0
                        ? (survey.answeredRequired / survey.requiredQuestions) * 
                          ((survey.requiredQuestions / (survey.requiredQuestions + survey.optionalQuestions)) * getResponsiveWidth(219))
                        : 0),
                  borderTopLeftRadius: 9999,
                  borderBottomLeftRadius: 9999,
                }}/>
                <View style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                }}>
                  {(survey.optionalQuestions !== undefined && survey.optionalQuestions > 0) && (
                    <View
                      style={{
                        borderWidth: 0.75,
                        borderColor: '#cccccc',
                        height: isTablet ? getResponsiveTabletHeight(8) : getResponsiveHeight(12),
                        borderRadius: 9999,
                        zIndex: 5,
                      }}
                    />
                  )}
                  <ImageBackground
                    style={{
                      backgroundColor: '#cccccc',
                      borderWidth: 0.5,
                      borderColor: '#9a9a9a',
                      height: isTablet ? getResponsiveTabletHeight(8) : getResponsiveHeight(6),
                      flexDirection: 'row',
                      borderTopRightRadius: 9999,
                      borderBottomRightRadius: 9999,
                      opacity: 1,
                      width: survey.optionalQuestions > 0 
                      ? (survey.optionalQuestions / (survey.requiredQuestions + survey.optionalQuestions)) * getResponsiveWidth(219) 
                      : 0, 
                    }}
                    source={NoiseTexture}
                  >
                    <View style={{
                      backgroundColor: '#7DA632',
                      height: isTablet ? getResponsiveTabletHeight(8) : getResponsiveHeight(6),
                      flexDirection: 'row',
                      width: isTablet 
                      ? getResponsiveTabletWidth(93) 
                      : (survey.requiredQuestions + survey.optionalQuestions > 0 
                          ? (survey.answeredOptional / survey.optionalQuestions) * ((survey.optionalQuestions / (survey.requiredQuestions + survey.optionalQuestions)) * getResponsiveWidth(219))
                          : 0),
                      borderTopRightRadius: 9999,
                      borderBottomRightRadius: 9999,
                    }}/>
                  </ImageBackground>
                </View>
              </View> 
              <Text style={{
                fontFamily: 'Poppins-SemiBold',
                color: '#f1f1f1',
                fontSize: isTablet ? getResponsiveTabletHeight(12) : getResponsiveHeight(10),
                marginLeft: getResponsiveHeight(8),
              }}>
                {Math.ceil((survey.answeredRequired / survey.requiredQuestions) * 100)}%
              </Text>
            </View>
          </View>
          <Text style={{
            fontFamily: survey.answeredRequired === 0 && survey.answeredOptional === 0 ? 'Poppins-Italic' : 'Poppins-Medium',
            color: '#9a9a9a',
            fontSize: isTablet ? getResponsiveTabletHeight(12) : getResponsiveHeight(10.5),
            marginTop: isTablet ? getResponsiveTabletHeight(4) : getResponsiveHeight(4),
          }}>
            {
              survey.answeredRequired === 0 && survey.answeredOptional === 0 ?
              `Not started`
              :
              `${survey.answeredRequired}/${survey.requiredQuestions} REQUIRED, ${survey.answeredOptional}/${survey.optionalQuestions} OPTIONAL`
            }
          </Text>
        
        </View>
      </View>
      ) : (
        <TouchableOpacity
          key={idx}
          onPress={() => {dispatch(replaceDocID(doc.formID)); dispatch(replaceDocUserState("consumer")); dispatch(replaceAppState(2)); dispatch(replaceDocsSurveyVersion(survey.surveyID))}}
          style={{
            width: isTablet ? getResponsiveTabletWidth(348) : getResponsiveWidth(358),
            height: isTablet ? getResponsiveTabletHeight(152) : getResponsiveHeight(116),
            backgroundColor: "#424242",
            marginBottom: isTablet ? getResponsiveTabletHeight(16) : getResponsiveHeight(8),
            borderRadius: 3,
            padding: isTablet ? getResponsiveTabletHeight(16) : getResponsiveHeight(16),
            flexDirection: 'row',
          }}
        >
          {!doc.image && <View 
            style={{
              width: isTablet ? getResponsiveTabletWidth(93) : getResponsiveWidth(65),
              height: isTablet ? getResponsiveTabletHeight(120) : getResponsiveHeight(84),
              backgroundColor: '#afafaf',
            }}
          />}
          {doc.image && <Image
            style={{
              width: isTablet ? getResponsiveTabletWidth(93) : getResponsiveWidth(65),
              height: isTablet ? getResponsiveTabletHeight(120) : getResponsiveHeight(84),
            }}
            source={{uri: doc.image}}
          />}
          <View
            style={{
              marginLeft: isTablet ? getResponsiveTabletWidth(16) : getResponsiveWidth(12),
              justifyContent: 'space-between',
            }}
          >
            <View>
              <Text
                numberOfLines={2}
                style={{
                  fontFamily: 'Poppins-SemiBold',
                  color: '#f1f1f1',
                  fontSize: isTablet ? getResponsiveTabletHeight(15) : getResponsiveHeight(14),
                  maxWidth: isTablet ? getResponsiveTabletWidth(186) : getResponsiveWidth(248),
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

              {
                Date.now() / 1000 < survey.dueOn && survey.completed !== true && 
                  <Text
                  style={{
                    fontFamily: 'Poppins-Regular',
                    color: '#f1f1f1',
                    fontSize: isTablet ? getResponsiveTabletHeight(13) : getResponsiveHeight(11.5),
                  }}
                >
                  Due: {timeConverter(survey.dueOn).date}
                </Text>
              }
              {
                Date.now() / 1000 > survey.dueOn && 
                  <Text
                  style={{
                    fontFamily: 'Poppins-Medium',
                    color: '#CF6679',
                    fontSize: isTablet ? getResponsiveTabletHeight(13) : getResponsiveHeight(11.5),
                  }}
                >
                  Past Due: {timeConverter(survey.dueOn).date}
                </Text>
              }
              {
                Date.now() / 1000 < survey.dueOn && survey.completed === true && 
                  <Text
                  style={{
                    fontFamily: 'Poppins-Medium',
                    color: '#7DA632',
                    fontSize: isTablet ? getResponsiveTabletHeight(13) : getResponsiveHeight(11.5),
                  }}
                >
                  Submitted: {timeConverter(survey.completedOn).date} 
                </Text>
              }
              </View>
            <View>
            {console.log('surveyyy', survey)}
            <View>
              <View style={{
                alignItems: 'center',
                justifyContent: 'space-between',
                flexDirection: 'row',
              }}>
                <View style={{
                  width: isTablet ? getResponsiveTabletWidth(93) :getResponsiveWidth(219),
                  backgroundColor: '#222222',
                  borderWidth: 0.5,
                  borderColor: '#9a9a9a',
                  borderRadius: 9999,
                  height: isTablet ? getResponsiveTabletHeight(8) : getResponsiveHeight(6),
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between'
                }}>
                  <View style={{
                    backgroundColor: '#76b1cc',
                    borderWidth: 0.5,
                    borderColor: '#9a9a9a',
                    height: isTablet ? getResponsiveTabletHeight(8) : getResponsiveHeight(6),
                    flexDirection: 'row',
                    width: isTablet 
                      ? getResponsiveTabletWidth(93) 
                      : (survey.requiredQuestions > 0 && survey.optionalQuestions >= 0 && survey.answeredRequired > 0
                          ? (survey.answeredRequired / survey.requiredQuestions) * 
                            ((survey.requiredQuestions / (survey.requiredQuestions + survey.optionalQuestions)) * getResponsiveWidth(219))
                          : 0),
                    borderTopLeftRadius: 9999,
                    borderBottomLeftRadius: 9999,
                  }}/>
                  <View style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                  }}>
                    {(survey.optionalQuestions !== undefined && survey.optionalQuestions > 0) && (
                      <View
                        style={{
                          borderWidth: 0.75,
                          borderColor: '#cccccc',
                          height: isTablet ? getResponsiveTabletHeight(8) : getResponsiveHeight(12),
                          borderRadius: 9999,
                          zIndex: 5,
                        }}
                      />
                    )}
                    <ImageBackground
                      style={{
                        backgroundColor: '#cccccc',
                        borderWidth: 0.5,
                        borderColor: '#9a9a9a',
                        height: isTablet ? getResponsiveTabletHeight(8) : getResponsiveHeight(6),
                        flexDirection: 'row',
                        borderTopRightRadius: 9999,
                        borderBottomRightRadius: 9999,
                        opacity: 1,
                        width: survey.optionalQuestions > 0 
                        ? (survey.optionalQuestions / (survey.requiredQuestions + survey.optionalQuestions)) * getResponsiveWidth(219) 
                        : 0, 
                      }}
                      source={NoiseTexture}
                    >
                      <View style={{
                        backgroundColor: '#7DA632',
                        height: isTablet ? getResponsiveTabletHeight(8) : getResponsiveHeight(6),
                        flexDirection: 'row',
                        width: isTablet 
                        ? getResponsiveTabletWidth(93) 
                        : (survey.requiredQuestions + survey.optionalQuestions > 0 
                            ? (survey.answeredOptional / survey.optionalQuestions) * ((survey.optionalQuestions / (survey.requiredQuestions + survey.optionalQuestions)) * getResponsiveWidth(219))
                            : 0),
                        borderTopRightRadius: 9999,
                        borderBottomRightRadius: 9999,
                      }}/>
                    </ImageBackground>
                  </View>
                </View> 
                <Text style={{
                  fontFamily: 'Poppins-SemiBold',
                  color: '#f1f1f1',
                  fontSize: isTablet ? getResponsiveTabletHeight(12) : getResponsiveHeight(10),
                  marginLeft: getResponsiveHeight(8),
                }}>
                  {Math.ceil((survey.answeredRequired / survey.requiredQuestions) * 100)}%
                </Text>
              </View>
            </View>
              {survey.completed !== true && 
                <Text style={{
                  fontFamily: survey.answeredRequired === 0 && survey.answeredOptional === 0 ? 'Poppins-Italic' : 'Poppins-Medium',
                  color: '#f1f1f1',
                  fontSize: isTablet ? getResponsiveTabletHeight(12) : getResponsiveHeight(10.5),
                  marginTop: isTablet ? getResponsiveTabletHeight(4) : getResponsiveHeight(4),
                }}>
                  {
                    survey.answeredRequired === 0 && survey.answeredOptional === 0 ?
                    `Not started`
                    :
                    `${survey.answeredRequired}/${survey.requiredQuestions} REQUIRED, ${survey.answeredOptional}/${survey.optionalQuestions} OPTIONAL`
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
