import { KeyboardAvoidingView, Image, Platform, Pressable, Text, TouchableOpacity, View, TextInput } from 'react-native';
import { useUniversalState } from '../../../../Context';
import { useGlobalState } from '../../../Context';
import { useDispatch } from 'react-redux';
import Popup from '../../../../ecoUI/Popup';
import EcoButton from '../../../../ecoUI/EcoButton';
import SlideUp from '../../../../universalComponents/SlideUp';
import EcoEdit from '../../../assets/icons/EcoEdit.svg';
import EcoPin from '../../../assets/icons/EcoPin.svg';
import EcoGuests from '../../../assets/icons/EcoGuests.svg';
import EcoDescription from '../../../assets/icons/EcoDescription.svg';
import EcoCameraModeAlbum from '../../../assets/icons/EcoCameraModeAlbum.svg';
import { replaceSelectedEvent } from '../../../slices/projectRenderSlice';


const EventDetails = ({useAlertHelpers}) => {
  const { 
    setShowMainNav, 
  } = useGlobalState();

  const {
    getResponsiveHeight,
    getResponsiveWidth,
		deviceHeight,
		deviceWidth,
		orgCode,
		timeConverter,
    isTablet,
    getResponsiveTabletHeight,
    getResponsiveTabletWidth,
  } = useUniversalState();

    const {
      setShowEventDetails,
      showMore, setShowMore,
      selectedEvent,


  } = useAlertHelpers

  const dispatch = useDispatch();

  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const startDate = new Date(selectedEvent.dateFrameStart * 1000);
  const endDate = new Date(selectedEvent.dateFrameEnd * 1000);
  const startDay = days[startDate.getDay()];
  const endDay = days[endDate.getDay()];

  const formatTimeWithPeriod = (time) => {
    if (!time) return null;
    const fullTime = timeConverter(time).time;
    const [timePart, period] = fullTime.split(' ');
    
    return `${timePart.split(':').slice(0, 2).join(':')}${period ? ` ${period}` : ''}`;
  };

  const convertedStartTime = formatTimeWithPeriod(selectedEvent.timeFrameStart);
  const convertedEndTime = formatTimeWithPeriod(selectedEvent.timeFrameEnd);


  return (
		<SlideUp
      toggler={() => {
        setShowEventDetails(false);
        dispatch(replaceSelectedEvent(null));
        setShowMore(0);
      }}
      padding={true}
      zIndex={25}
    >
      <View style={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: getResponsiveHeight(20),
      }}>
        <Text style={{
          fontSize: getResponsiveHeight(14.8),
          fontFamily: 'Poppins-Medium',
          color: '#F1F1F1',
        }}
        numberOfLines={1}
        >
          {selectedEvent.title}
        </Text>
      </View>

      <Text style={{
        marginTop: getResponsiveHeight(8),
        fontSize: getResponsiveHeight(12),
        fontFamily: 'Poppins-Regular',
        color: '#cccccc',
      }}>
        {startDay}, {timeConverter(selectedEvent.dateFrameStart).date} {selectedEvent.timeFrameStart && `at ${convertedStartTime}`}
        {' '}-{' '}
        {endDay}, {timeConverter(selectedEvent.dateFrameEnd).date} {selectedEvent.timeFrameEnd && `at ${convertedEndTime}`}
      </Text>

      {(selectedEvent.location || (selectedEvent.guests && selectedEvent.guests.length > 0) || selectedEvent.description) &&
        <View style={{
          borderBottomWidth: 1,
          borderBottomColor: 'rgba(204,204,204,0.28)',
          marginTop: getResponsiveHeight(10),
        }}/>
      }

      {selectedEvent.location &&
        <View style={{
          marginTop: getResponsiveHeight(16),
          flexDirection: 'row',
          alignItems: 'center',
        }}>
          <EcoPin />
          
          <View style={{
            flexDirection: 'column',
            marginLeft: getResponsiveWidth(20),
          }}>
            <Text style={{
              fontSize: getResponsiveHeight(13),
              fontFamily: 'Poppins-Regular',
              color: '#ededed',
            }}>
              {selectedEvent.location.split(',')[0]}
            </Text>

            <Text style={{
              fontSize: getResponsiveHeight(12),
              fontFamily: 'Poppins-Regular',
              color: '#cccccc',
              marginTop: getResponsiveHeight(4),
            }}>
              {selectedEvent.location
              .split(',')
              .slice(1,3)
              .map((part, index) => index === 0 ? part.trim() : part)
              .join(',')
            }
            </Text>
          </View>

        </View>
      }

      {selectedEvent.guests && selectedEvent.guests.length > 0 ? (
        <View style={{
          flexDirection: 'row',
          alignItems: 'flex-start',
          marginTop: selectedEvent.location ? getResponsiveHeight(24) : getResponsiveHeight(16),
          maxHeight: showMore === 1 ? undefined : getResponsiveHeight(90),
          overflow: 'hidden',
          
        }}
        >
          <View style={{
            marginTop: getResponsiveHeight(8),
          }}>
          <EcoGuests />
          </View>
          {showMore !== 1 ?
            <View style={{
              marginLeft: getResponsiveWidth(14),
              flexDirection: 'row',
              flexWrap: 'wrap',
              alignItems: 'center',
            }}>
              {selectedEvent.guests.slice(0,6).map((guest, index) => {
                  if (!guest.name) return '';

                  const parts = guest.name.trim().split(/\s+/);
                  const firstNameInitial = parts[0]?.charAt(0) || '';
                  const lastNameInitial = parts.length > 1 ? parts[parts.length - 1].charAt(0) : '';
                
                  const initials = (firstNameInitial + lastNameInitial).toUpperCase();
                
                return (
                  <View
                    key={index}
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      marginRight: getResponsiveWidth(16),
                      marginBottom: getResponsiveHeight(8),
                    }}
                  >
                    {guest.pfp ?
                      <Image 
                        source={{uri: guest.pfp}}
                        style={{
                          borderRadius: 9999,
                          width: isTablet ? getResponsiveTabletWidth(42) : getResponsiveWidth(24),
                          height: isTablet ? getResponsiveTabletHeight(42) : getResponsiveHeight(24),
                        }}
                      />
                      :
                      <View style={{
                        borderRadius: 9999,
                        width: isTablet ? getResponsiveTabletWidth(42) : getResponsiveWidth(24),
                        height: isTablet ? getResponsiveTabletHeight(42) : getResponsiveHeight(24),
                        backgroundColor: '#4b4b4b',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}>
                        {/* <EcoCameraModeAlbum 
                          width={getResponsiveWidth(12)}
                          height={getResponsiveHeight(12)}
                          stroke={'#cccccc'}
                        /> */}
                        <Text style={{
                          fontSize: getResponsiveHeight(11),
                          fontFamily: 'Poppins-Medium',
                          color: '#f1f1f1',
                        }}>
                          {initials}
                        </Text>
                      </View>
                    }
                    <Text style={{
                      fontSize: getResponsiveHeight(12.5),
                      fontFamily: 'Poppins-Regular',
                      color: '#ededed',
                      marginLeft: getResponsiveWidth(8),
                    }}>
                      {guest.name}
                    </Text>
                  </View>
                )
              })}
              {selectedEvent.guests.length > 6 &&
                <Pressable 
                  onPress = {() => {setShowMore(1)}}
                >
                  <Text style={{
                    fontSize: getResponsiveHeight(12),
                    fontFamily: 'Poppins-Medium',
                    color: '#a9a9a9',
                  }}>
                    more...
                  </Text>
                </Pressable>
              }
            </View>
          :
            null
          }
        </View>
        ) : (
          null
        )
      }

      {selectedEvent.description &&
        <View style={{
          flexDirection: 'row',
          alignItems: 'flex-start',
          marginTop: getResponsiveHeight(30),
        }}>
          <EcoDescription />

          <Text style={{
            fontSize: getResponsiveHeight(12.5),
            fontFamily: 'Poppins-Regular',
            color: '#ededed',
            marginLeft: getResponsiveWidth(16),
            flexWrap: 'wrap',
          }}>
            {selectedEvent.description}
          </Text>
        </View>
      }

      <View style={{
        marginTop: selectedEvent.location || selectedEvent.guests || selectedEvent.description ? getResponsiveHeight(44) : getResponsiveHeight(48),
      }}/>

		</SlideUp>
  );
};

export default EventDetails;
