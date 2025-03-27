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
import Picker from "../../../../universalComponents/Picker";
import { openRepeatSelection, openAssignPopup, openVersionSelection, closeVersionSelection, closeAssignPopup } from "../../../slices/docsDataSlice";
import { useDispatch } from "react-redux";
import EcoCameraModeAlbum from "../../../assets/icons/EcoCameraModeAlbum.svg";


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
		selectedVersion,
		showVersionSelection,
		assignList,
		assigneeSearch,
		isFocused,
    selectedRepeat,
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
		modalVersions, setModalVersions,



    handleCreateSurvey,
    handleSetSurveyDate,
		handleAssignList,
		handleRemoveAssignee,
		handleAssigneeSearch,


    styles,
  } = useModalHelpers

	const dispatch = useDispatch()

  return (
    <Animated.View
      entering={FadeIn}
      exiting={FadeOut}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: deviceWidth,
        height: deviceHeight,
        backgroundColor: 'rgba(0,0,0,0.83)',
        zIndex: 100,
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <Animated.View
        entering={FadeIn}
        exiting={FadeOut}
        style={{
          width: getResponsiveWidth(358),
          backgroundColor: '#1e1e1e',
          borderRadius: 5,
          paddingHorizontal: getResponsiveWidth(16),
          flexDirection: 'column',
          paddingVertical: getResponsiveHeight(24),
        }}
      >
        <Text style={{
          color: '#f1f1f1',
          fontSize: getResponsiveHeight(16),
          fontFamily: 'Poppins-SemiBold',
        }}>
          Assign
        </Text>
        <View style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginTop: getResponsiveHeight(28),
        }}>
          <View style={{
            flexDirection: 'column'
          }}>
            <Text style={{
              color: '#ededed',
              fontSize: getResponsiveHeight(13),
              fontFamily: 'Poppins-Medium',
            }}>
              Version selected
            </Text>
            <TouchableOpacity
              onPress={() => dispatch(openVersionSelection())}
              style={{
                marginTop: getResponsiveHeight(8),
                width: getResponsiveWidth(155),
                borderWidth: 1, 
                borderColor: '#5d5d5d',
                borderRadius: 2,
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
                height: getResponsiveHeight(34),
              }}
            >
              <Text style={{
                color: '#f1f1f1',
                fontSize: getResponsiveHeight(13),
                fontFamily: 'Poppins-Regular',
                paddingHorizontal: getResponsiveWidth(8),
              }}>
                {(() => {
                  const [month, day, year] = timeConverter(modalDoc.lastModified).date.split('/');
                  const newYear = year.slice(-2);
                  return `${month}/${day}/${newYear}`;
                })()}
                {' '}
                {(() => {
                  const [time, period] = timeConverter(modalDoc.lastModified).time.split(' ');
                  const [hours, minutes] = timeConverter(modalDoc.lastModified).time.split(':');
                  return `${hours}:${minutes} ${period}`;
                })()}
              </Text>
              <View style={{
                borderTopRightRadius: 2, 
                borderBottomRightRadius: 2,
                backgroundColor: '#4b4b4b',
                alignItems: 'center',
                justifyContent: 'center',
                height: getResponsiveHeight(32),
                width: getResponsiveWidth(30),
              }}>
                <EcoBackArrow 
                  transform={[{rotate: '270deg'}]}
                  height={getResponsiveHeight(11)}
                />
              </View>
            </TouchableOpacity>
          </View>

          <View style={{
            flexDirection: 'column'
          }}>
            <Text style={{
              color: '#ededed',
              fontSize: getResponsiveHeight(13),
              fontFamily: 'Poppins-Medium',
            }}>
              Due
            </Text>
            <TouchableOpacity
              onPress={() => setShowDatePicker(true)}
              style={{
                marginTop: getResponsiveHeight(8),
                width: getResponsiveWidth(155),
                borderWidth: 1, 
                borderColor: '#5d5d5d',
                borderRadius: 2,
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
                height: getResponsiveHeight(34),
              }}
            >
              <Text style={{
                color: '#f1f1f1',
                fontSize: getResponsiveHeight(13),
                fontFamily: 'Poppins-Regular',
                paddingHorizontal: getResponsiveWidth(8),
              }}>
                {assignDueDate ? timeConverter(assignDueDate).date : `${new Date().getMonth() + 1}/${new Date().getDate()}/${new Date().getFullYear()}`}
              </Text>
              <View style={{
                borderTopRightRadius: 2, 
                borderBottomRightRadius: 2,
                backgroundColor: '#4b4b4b',
                alignItems: 'center',
                justifyContent: 'center',
                height: getResponsiveHeight(32),
                width: getResponsiveWidth(30),
              }}>
                <EcoEdit 
                  height={getResponsiveHeight(13)}
                  stroke='#f1f1f1'
                />
              </View>
            </TouchableOpacity>
          </View>
        </View>
        <View style={{
          flexDirection: 'column',
          marginTop: getResponsiveHeight(20),
        }}>
          <Text style={{
            color: '#ededed',
            fontSize: getResponsiveHeight(13),
            fontFamily: 'Poppins-Medium',
          }}>
            Repeat every
          </Text>
          <TouchableOpacity
            onPress={() => dispatch(openRepeatSelection())}
            style={{
              marginTop: getResponsiveHeight(8),
              width: getResponsiveWidth(155),
              borderWidth: 1, 
              borderColor: '#5d5d5d',
              borderRadius: 2,
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              height: getResponsiveHeight(34),
            }}
          >
            <Text style={{
              color: '#f1f1f1',
              fontSize: getResponsiveHeight(13),
              fontFamily: 'Poppins-Regular',
              paddingHorizontal: getResponsiveWidth(8),
            }}>
              {/* wait for backend val */}
            </Text>
            <View style={{
              borderTopRightRadius: 2, 
              borderBottomRightRadius: 2,
              backgroundColor: '#4b4b4b',
              alignItems: 'center',
              justifyContent: 'center',
              height: getResponsiveHeight(32),
              width: getResponsiveWidth(30),
            }}>
              <EcoBackArrow 
                transform={[{rotate: '270deg'}]}
                height={getResponsiveHeight(11)}
              />
            </View>
          </TouchableOpacity>
        </View>
        <View style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginTop: getResponsiveHeight(44),
        }}>
					<EcoButton 
						subtext={'Back'}
						borderColor='#707070'
						border={true}
						onPress={() => {dispatch(closeAssignPopup());}}
					/>
					<EcoButton 
						subtext={'Assign'}
						color={'#76B1CC'}
						//onPress={() => dispatch(openAssignPopup())}
						//disabled={assignList.length === 0}
					/>
        </View>
      </Animated.View>
      {showDatePicker &&
        <Animated.View
          entering={FadeIn}
          exiting={FadeOut}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: deviceWidth,
            height: deviceHeight,
            backgroundColor: 'rgba(0,0,0,0.83)',
            zIndex: 100,
            justifyContent: 'center',
            alignItems: 'center',
          }}
          >
          <Animated.View
            entering={FadeIn}
            exiting={FadeOut}
            style={{
              width: getResponsiveWidth(358),
              backgroundColor: '#1e1e1e',
              borderRadius: 5,
              flexDirection: 'column',
              paddingVertical: getResponsiveHeight(24),
            }}
          >
            <Text style={{
              color: '#F1F1F1',
              fontSize: getResponsiveHeight(15),
              fontFamily: 'Poppins-SemiBold',
              paddingHorizontal: getResponsiveWidth(16),
            }}>
              Select due date
            </Text>
            <View style={{
              alignItems: 'center',
              marginTop: getResponsiveHeight(20),
            }}>
              <CalendarPicker
                onDateChange={handleSetSurveyDate}
                textStyle={{ color: '#ededed', fontFamily: 'Poppins-Medium', fontSize: getResponsiveHeight(13), paddingHorizontal: getResponsiveWidth(8), }}
                selectedDayStyle={{ backgroundColor: '#76b1cc' }}
                selectedDayTextStyle={{ color: '#f1f1f1', fontFamily: 'Poppins-Medium', fontSize: getResponsiveHeight(13) }}
                monthTitleStyle={{ color: '#f1f1f1', fontFamily: 'Poppins-SemiBold', fontSize: getResponsiveHeight(13) }}
                yearTitleStyle={{ color: '#f1f1f1', fontFamily: 'Poppins-SemiBold', fontSize: getResponsiveHeight(13) }}
                todayBackgroundColor='#1e1e1e'
                todayTextStyle={{ color: '#ededed', fontFamily: 'Poppins-Medium', fontSize: getResponsiveHeight(12) }}
                style={{
                  paddingHorizontal: getResponsiveWidth(16),
                  width: '90%'
                }}
              />
            </View>
            <View
              style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              zIndex: 40,
              marginTop: getResponsiveTabletHeight(28),
              paddingHorizontal: getResponsiveWidth(16),
            }}
            >
              <EcoButton 
                subtext={'Cancel'}
                borderColor='#707070'
                border={true}
                onPress={() => {setAssignDueDate(null); setShowDatePicker(false)}}
              />
              <EcoButton 
                subtext={'Confirm'}
                color={'#76b1cc'}
                onPress={ () => {setShowDatePicker(false)}}
              />
            </View>
          </Animated.View>
        </Animated.View>
      }
    </Animated.View>
  )
}
export default Assign;