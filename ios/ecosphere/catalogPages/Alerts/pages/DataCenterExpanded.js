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



const DataCenterExpanded = ({useAlertHelpers}) => {
  const { 
    setShowMainNav, 
  } = useGlobalState();

  const {
    getResponsiveHeight,
    getResponsiveWidth,
		deviceHeight,
		deviceWidth,
  } = useUniversalState();

  const {
		showDCDrag, setShowDCDrag,
		showDCCalendar, setShowDCCalendar,
  } = useAlertHelpers

	const dispatch = useDispatch();

	//to save between drag and drag order, maybe put everything (design) into an array state and update it per drag changes?

  return (
    <>
			<View>
				<View style={{
					flexDirection: 'row',
					alignItems: 'center',
					justifyContent: 'space-between', 
					paddingHorizontal: getResponsiveWidth(16),
				}}>
					<View style={{
						flexDirection: 'row',
						alignItems: 'center',
						justifyContent: 'center',
					}}>
						<View style={{
							alignItems: 'center',
							justifyContent: 'center',
							borderRadius: 9999,
							backgroundColor: '#4e4e4e',
							width: getResponsiveWidth(22),
							height: getResponsiveHeight(22),
							marginRight: getResponsiveWidth(8),
						}}>
							<DCCalendar />
						</View>
						<Text style={{
							fontSize: getResponsiveHeight(14.5),
							fontFamily: 'Poppins-SemiBold',
							color: '#F1F1F1',
						}}>
							Schedule
						</Text>
					</View>
					<TouchableOpacity 
						onPress={() => setShowDCCalendar(true)}
						style={{
							flexDirection: 'row',
							alignItems: 'center',
							justifyContent: 'center',
					}}>
						<Text style={{
							fontSize: getResponsiveHeight(14),
							fontFamily: 'Poppins-Medium',
							color: '#F1F1F1',
							marginRight: getResponsiveWidth(8),
						}}>
							{/* # of events or calendar if no events */} test
						</Text>
						<EcoContinue />
					</TouchableOpacity>
				</View>
				<Text style={{
					fontSize: getResponsiveHeight(14.5),
					fontFamily: 'Poppins-Italic',
					color: '#cccccc', 
					marginTop: getResponsiveHeight(28),
					textAlign: 'center',
				}}>
					No upcoming events...
				</Text>
				<View style={{
					width: deviceWidth,
					borderBottomColor: 'rgba(204,204,204,0.24)',
					marginTop: getResponsiveHeight(24),
					borderBottomWidth: 1,
				}}/>
			</View>
		</>
  );
};

export default DataCenterExpanded;
