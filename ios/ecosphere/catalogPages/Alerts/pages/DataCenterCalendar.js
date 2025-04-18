import { Pressable, Text, TouchableOpacity, View } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { gridArea } from '../../../../layoutHelpers';
import { useUniversalState } from '../../../../Context';
import { useGlobalState } from '../../../Context';
import EcoExpand from '../../../assets/icons/EcoExpand.svg';
import { useDispatch } from 'react-redux';
import useAlertHelpers from '../useAlertHelpers';
import DCCalendar from '../../../assets/icons/DCCalendar.svg';
import EcoContinue from '../../../assets/icons/EcoContinue.svg';
import DataCenterExpanded from './DataCenterExpanded';
import SvgButton from '../../../../ecoUI/SvgButton';
import EcoBack from '../../../assets/icons/EcoBack.svg';
import EcoCalendar from '../../../assets/icons/EcoCalendar.svg';
import EcoNewEvent from '../../../assets/icons/EcoNewEvent.svg';
import { get } from 'react-native/Libraries/TurboModule/TurboModuleRegistry';



const DataCenterCalendar = ({useAlertHelpers}) => {
  const { 
    setShowMainNav, 
  } = useGlobalState();

  const {
    getResponsiveHeight,
    getResponsiveWidth,
		deviceHeight,
		deviceWidth,
		orgs,
    orgCode,
  } = useUniversalState();

  const {
		showDCDrag, setShowDCDrag,
		showDCCalendar, setShowDCCalendar,
		gridCalendar, setGridCalendar,
		showNewEvent, setShowNewEvent,
		events,
  } = useAlertHelpers

	const dispatch = useDispatch();

  return (
    <View style={{
			width: deviceWidth,
			height: deviceHeight,
			backgroundColor: '#1e1e1e',
			zIndex: 15,
			position: 'absolute',
		}}>
			<View style={{
				flexDirection: 'row',
				alignItems: 'center',
				paddingHorizontal: getResponsiveWidth(16),
				marginTop: getResponsiveHeight(44),
				justifyContent: 'space-between',
			}}>
				<TouchableOpacity 
					onPress={() => setShowDCCalendar(false)}
					style={{
						flexDirection: 'row',
						alignItems: 'center'
					}}
				>
					<EcoBack 
						height={getResponsiveHeight(16)}
						width={getResponsiveWidth(12)}
					/>
					<Text style={{
						fontSize: getResponsiveHeight(12),
						fontFamily: 'Poppins-Regular',
						color: '#F1F1F1',
						marginLeft: getResponsiveWidth(8),
					}}>
						Data Center
					</Text>
				</TouchableOpacity>

				<SvgButton 
					onPress={() => setGridCalendar(!gridCalendar)}
					hitSlop={getResponsiveHeight(10)}
				>
					<EcoCalendar />
				</SvgButton>
			</View>


				{!gridCalendar && (
					<View style={{
						marginTop: getResponsiveHeight(20),
					}}>

					</View>
				)}

			{/* //depends on role */}
			{console.log('events', events)}
			<View style={{
				position: 'absolute',
				bottom: 0,
				left: 0,
				backgroundColor: '#2a2a2a',
				borderTopLeftRadius: 4, 
				borderTopRightRadius: 4,
				paddingHorizontal: getResponsiveWidth(16),
				paddingTop: getResponsiveHeight(12),
				paddingBottom: getResponsiveHeight(24),
				width: deviceWidth,
			}}>
				<TouchableOpacity style={{
					flexDirection: 'row',
					alignItems: 'center',
				}}
					onPress={() => setShowNewEvent(true)}
				>
					<EcoNewEvent />
					<Text style={{
						fontSize: getResponsiveHeight(14),
						fontFamily: 'Poppins-Medium',
						color: '#F1F1F1',
						marginLeft: getResponsiveWidth(12),
					}}>
						New Event
					</Text>
				</TouchableOpacity>
			</View>
    </View>
  );
};

export default DataCenterCalendar;
