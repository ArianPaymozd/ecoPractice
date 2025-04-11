import { Pressable, Text, TouchableOpacity, View } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { gridArea } from '../../../../layoutHelpers';
import { useUniversalState } from '../../../../Context';
import { useGlobalState } from '../../../Context';
import EcoExpand from '../../../assets/icons/EcoExpand.svg';
import { useDispatch } from 'react-redux';
import useAlertHelpers from '../useAlertHelpers';
import DCCalendar from '../../../assets/icons/DCCalendar.svg';
import DataCenterExpanded from './DataCenterExpanded';
import DataCenterCalendar from './DataCenterCalendar';
import SvgButton from '../../../../ecoUI/SvgButton';



const NewEvent = ({useAlertHelpers}) => {
  const { 
    setShowMainNav, 
  } = useGlobalState();

  const {
    getResponsiveHeight,
    getResponsiveWidth,
		deviceHeight,
		deviceWidth,
		orgCode,
  } = useUniversalState();

	const {
    showPreview,
    showDCDrag, setShowDCDrag,
    showDCCalendar, setShowDCCalendar,
    showNewEvent, setShowNewEvent,
		eventTitle,
		eventLocation,
		eventDescription,
		eventGuests,
		eventRecur,
		eventReminder,
		eventTimeStart,
		eventTimeEnd,
		eventDateStart,
		eventDateEnd,
		eventAllDay,
		eventColor,
		events,



		handleCreateEvent,
  } = useAlertHelpers

	const dispatch = useDispatch();

  return (
    <View style={{
			width: deviceWidth,
			height: deviceHeight,
			backgroundColor: '#1e1e1e',
			zIndex: 20,
			position: 'absolute',
			paddingHorizontal: getResponsiveWidth(16),
		}}>
			<View style={{
				flexDirection: 'row',
				alignItems: 'center',
				justifyContent: 'space-between',
				marginTop: getResponsiveHeight(48),
			}}>
				<TouchableOpacity
					onPress={() => setShowNewEvent(false)}
				>
					<Text style={{
						fontSize: getResponsiveHeight(12),
						color: '#cccccc',
						fontFamily: 'Poppins-Regular',
					}}>
						Cancel
					</Text>
				</TouchableOpacity>
				<Text style={{
					fontSize: getResponsiveHeight(13.5),
					color: '#f1f1f1',
					fontFamily: 'Poppins-SemiBold',
				}}>
					New Event
				</Text>
				<TouchableOpacity>
					<Text style={{
						fontSize: getResponsiveHeight(13),
						color: '#76B1CC',
						fontFamily: 'Poppins-SemiBold',
					}}>
						Create
					</Text>
				</TouchableOpacity>
			</View>

			<View>
				<Text>
					Event Title *
				</Text>
			</View>
    </View>
  );
};

export default NewEvent;
