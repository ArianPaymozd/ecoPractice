import { Image, Pressable, Text, Touchable, TouchableOpacity, View } from "react-native"
import { useUniversalState } from "../../../../Context"

import EcoBackArrow from '../../../../assets/EcoBackArrow.svg';
import EcoEdit from '../../../assets/icons/EcoEdit.svg';
import EcoCheck from '../../../assets/icons/EcoCheck.svg';
import { useGlobalState } from "../../../Context";
import Animated, { FadeIn, FadeOut, SlideInDown, SlideOutDown } from "react-native-reanimated";
import CalendarPicker from "react-native-calendar-picker";
import SlideUp from "../../../../universalComponents/SlideUp";
import SvgButton from "../../../../ecoUI/SvgButton";
import EcoButton from "../../../../ecoUI/EcoButton";
import Popup from "../../../../ecoUI/Popup";
import Reassign from "../popups/Reassign";

const Assign = ({useModalHelpers}) => {
  const {
    deviceWidth,
    deviceHeight,
    getResponsiveWidth,
    getResponsiveHeight,
    roles,
    surveys,
    timeConverter,
    isTablet,
    getResponsiveTabletHeight, 
    getResponsiveTabletWidth,
  } = useUniversalState()

  const {
    docInfo,
    setShowModal,
   } = useGlobalState()

  
  const {
    modalDoc,
    setShowAssignDocument,
    assignmentStatus, setAssignmentStatus,  
    showDatePicker, setShowDatePicker,
    assignDueDate, setAssignDueDate,
    showReassign, setShowReassign,
    replaceSurveyID, setReplaceSurveyID,
    replaceRole, setReplaceRole,



    handleCreateSurvey,
    handleSetSurveyDate,


    styles,
  } = useModalHelpers

  return (
    <View
      style={{
        height: deviceHeight,
        width: deviceWidth,
        position: 'absolute',
        top: 0,
        left: 0,
        // justifyContent: 'center',
        // alignItems: 'center',
        backgroundColor: '#171717',
        zIndex: 30,
      }}
    >
      <View style={{
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: isTablet ? getResponsiveTabletHeight(60) : getResponsiveHeight(76),
        paddingHorizontal: isTablet ? getResponsiveTabletWidth(24) : getResponsiveWidth(16),
      }}>
        <SvgButton onPress={() => {setShowAssignDocument(false); setShowModal(false)}}>
          <EcoBackArrow 
            height={isTablet ? getResponsiveTabletHeight(20) : getResponsiveHeight(16)}
            width={isTablet ? getResponsiveTabletWidth(20) : getResponsiveWidth(16)}
          />
        </SvgButton>

        <Text style={{
          ...styles.headerText,
          fontSize: isTablet ? getResponsiveTabletHeight(18.5) : getResponsiveHeight(15),
          marginLeft: isTablet ? getResponsiveTabletWidth(24) : getResponsiveWidth(16),
        }}>
          Assign Document/Assignment Status
        </Text>

      </View>

      <TouchableOpacity 
        hitSlop={getResponsiveHeight(10)}
        style={{
          alignSelf: 'flex-start',
          flexDirection: 'row', 
          marginLeft: isTablet ? getResponsiveTabletHeight(68) : getResponsiveWidth(48),
          marginTop: isTablet ? getResponsiveTabletHeight(16) : getResponsiveHeight(12),
          alignItems: 'center',
        }}
        onPress={() => setShowDatePicker(true)}
      >

        <Text style={{
          ...styles.subtext,
          marginRight: isTablet ? getResponsiveTabletWidth(8) : getResponsiveWidth(8),
          fontSize: isTablet ? getResponsiveTabletHeight(16) : getResponsiveHeight(13),
        }}>
          {assignDueDate ? timeConverter(assignDueDate).date : "Select due date (REQUIRED)"}
        </Text>
        
        <EcoEdit 
          stroke='#cccccc'
          height={isTablet ? getResponsiveTabletHeight(16) : getResponsiveHeight(13)}
          width={isTablet ? getResponsiveTabletWidth(16) : getResponsiveWidth(13)}
        />

      </TouchableOpacity>

      <View style={{      
        paddingBottom: isTablet ? getResponsiveTabletHeight(40) : getResponsiveHeight(32),
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(204,204,204,0.24)',}}>
      </View>

      {roles.map((role, index) => {
        let survey = undefined
        let latest = -Infinity
        for (const s of surveys) {
          if (s.dueOn > latest && s.userEmail === role.email && s.formID === modalDoc.formID) {
            latest = s.dueOn
            survey = s
          }
        }
        const curSurvey = surveys.find(survey => survey.userEmail === role.email && survey.formID === modalDoc.formID && survey.versionID === modalDoc.currentVersion)
        return <View style={{      
          borderBottomWidth: 1,
          borderBottomColor: 'rgba(204,204,204,0.24)',
        }}>
          <View style={{
            flexDirection: 'row',
            alignItems: 'center',
            paddingHorizontal: isTablet ? getResponsiveTabletWidth(24) : getResponsiveWidth(16),
            paddingVertical: isTablet ? getResponsiveTabletHeight(16) : getResponsiveHeight(16),
            justifyContent: 'space-between',
          }}>
  
            <View style={{
              flexDirection: 'row',
            }}>
              <View style={{
                marginRight: isTablet ? getResponsiveTabletWidth(16) : getResponsiveWidth(12),
              }}>
                <Image 
                  source={{uri: role.pfp}}
                  style={{
                    borderRadius: 9999,
                    width: isTablet ? getResponsiveTabletWidth(42) : getResponsiveWidth(36),
                    height: isTablet ? getResponsiveTabletHeight(42) : getResponsiveHeight(36),
                    backgroundColor: 'white'
                  }}
                />
  
              </View>
              <View style={{
                flexDirection: 'column',
                justifyContent: 'center'
              }}>
                <Text style={{
                  ...styles.modalText,
                  fontSize: isTablet ? getResponsiveTabletHeight(16) : getResponsiveHeight(13),  
                }}
                numberOfLines={1}
                maxwidth={isTablet ? getResponsiveTabletWidth(499) : getResponsiveWidth(229)}
                >
                  {role.name}
                </Text>
  
                {curSurvey !== undefined && curSurvey.completed &&
                  <Text style={{
                    marginTop: isTablet ? getResponsiveTabletHeight(4) : getResponsiveHeight(4),
                    fontSize: isTablet ? getResponsiveTabletHeight(14) : getResponsiveHeight(12.5),
                    ...styles.subtext,
                  }}>
                    Date completed: {timeConverter(survey.completedOn).date}
                  </Text>
                }
              </View>
            </View>
  
            { survey !== undefined && curSurvey === undefined && 
              <TouchableOpacity
                hitSlop={getResponsiveHeight(10)}
                onPress={() => {setReplaceSurveyID(survey.surveyID); setReplaceRole(role); setShowReassign(true)}}
              >
                <Text style={{
                  // fontSize: isTablet ? getResponsiveTabletHeight(16) : getResponsiveHeight(13),
                  // fontFamily: 'Poppins-Italic',
                  // color: '#c0c0c0',
                  fontSize: isTablet ? getResponsiveTabletHeight(15) : getResponsiveHeight(13),
                  fontFamily: isTablet ? 'Poppins-Medium' : 'Poppins-SemiBold',
                  color: assignDueDate ? '#93ddff' : '#727272'
                }}>
                  Reassign
                </Text>
              </TouchableOpacity>
            }
            { survey === undefined &&
              <TouchableOpacity
                hitSlop={getResponsiveHeight(10)}    
                onPress={() => {handleCreateSurvey(role)}}
                disabled={assignDueDate === null}
              >
                <Text style={{
                  fontSize: isTablet ? getResponsiveTabletHeight(15) : getResponsiveHeight(13),
                  fontFamily: isTablet ? 'Poppins-Medium' : 'Poppins-SemiBold',
                  color: assignDueDate ? '#93ddff' : '#727272'
                }}>
                  Assign
                </Text>
              </TouchableOpacity>
            }
  
            {curSurvey !== undefined &&
              <View style={{
                flexDirection: 'row',
                alignItems: 'center',
              }}>
                <Text style={{
                  fontSize: isTablet ? getResponsiveTabletHeight(15) : getResponsiveHeight(12),
                  marginRight: isTablet ? getResponsiveTabletWidth(8) : getResponsiveWidth(8),
                  fontFamily: 'Poppins-Italic',
                  color: '#9a9a9a',
                }}>
                  {curSurvey.completed ? "Completed" : "Assigned"}
                </Text>
                {survey.completed && <EcoCheck 
                  width={getResponsiveWidth(11)}
                  height={getResponsiveHeight(8)}
                  stroke='#9a9a9a'
                  strokeWidth={1.5}
                />}
              </View>
            }
  
          </View>
        </View>
      })}

      {showDatePicker && isTablet ?
        <Popup
          width={444}
        >
          <View style={{
            marginTop: getResponsiveTabletHeight(-64),
            paddingVertical: getResponsiveTabletHeight(8),
          }}>
            <CalendarPicker
            
              onDateChange={handleSetSurveyDate}
              textStyle={{ color: '#ededed', fontFamily: 'Poppins-Medium', fontSize: getResponsiveTabletHeight(14) }}
              selectedDayStyle={{ backgroundColor: '#76b1cc' }}
              selectedDayTextStyle={{ color: '#ededed', fontFamily: 'Poppins-SemiBold', fontSize: getResponsiveTabletHeight(16) }}
              monthTitleStyle={{ color: '#f1f1f1', fontFamily: 'Poppins-SemiBold', fontSize: getResponsiveTabletHeight(17) }}
              yearTitleStyle={{ color: '#f1f1f1', fontFamily: 'Poppins-SemiBold', fontSize: getResponsiveTabletHeight(17) }}
              todayBackgroundColor='#171717'
              todayTextStyle={{ color: '#ededed', fontFamily: 'Poppins-Medium', fontSize: getResponsiveTabletHeight(16) }}
              height={420}
              width={420}
            />

            <View
              style={{
              flexDirection: 'row',
              justifyContent: 'space-evenly',
              zIndex: 40,
              marginTop: getResponsiveTabletHeight(40),
              }}
            >
              <EcoButton 
                subtext={'Cancel'}
                color={'#3F3F3F'}
                width={162}
                onPress={() => {setAssignDueDate(null); setShowDatePicker(false)}}
              />
              <EcoButton 
                subtext={'Confirm'}
                color={'#76b1cc'}
                onPress={ () => {setShowDatePicker(false)}}
                width={162}
              />
            </View>
          </View>
        </Popup>
      : showDatePicker ?
        <SlideUp toggler={() => setShowDatePicker(false)}>
          <View 
            style={{
              marginTop: getResponsiveHeight(20),
            }}
          />
          <CalendarPicker
              onDateChange={handleSetSurveyDate}
              textStyle={{ color: '#ededed', fontFamily: 'Poppins-Medium', fontSize: getResponsiveHeight(15) }}
              selectedDayStyle={{ backgroundColor: '#76b1cc' }}
              selectedDayTextStyle={{ color: '#ededed', fontFamily: 'Poppins-SemiBold', fontSize: getResponsiveHeight(15) }}
              monthTitleStyle={{ color: '#f1f1f1', fontFamily: 'Poppins-SemiBold', fontSize: getResponsiveHeight(16) }}
              yearTitleStyle={{ color: '#f1f1f1', fontFamily: 'Poppins-SemiBold', fontSize: getResponsiveHeight(16) }}
              todayBackgroundColor='#171717'
              todayTextStyle={{ color: '#ededed', fontFamily: 'Poppins-Medium', fontSize: getResponsiveHeight(15) }}
          />
          <View
              style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              paddingHorizontal: getResponsiveWidth(16),
              zIndex: 40,
              marginTop: getResponsiveHeight(28),
              }}
          >
          <EcoButton 
            subtext={'Cancel'}
            color={'#3F3F3F'}
            width={isTablet ? 162 : 171}
            onPress={() => {setAssignDueDate(null); setShowDatePicker(false)}}
          />
          <EcoButton 
            subtext={'Confirm'}
            color={'#76b1cc'}
            onPress={ () => {setShowDatePicker(false)}}
            width={isTablet ? 162 : 171}
          />
          </View>
          <View 
            style={{
              marginTop: getResponsiveHeight(56),
            }}
          />
        </SlideUp>
      : null
      }
      {
        showReassign && <Reassign useModalHelpers={useModalHelpers} />
      }
    </View>
  )
}

export default Assign