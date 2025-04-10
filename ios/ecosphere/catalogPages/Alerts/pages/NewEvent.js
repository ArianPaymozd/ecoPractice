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
  } = useUniversalState();

	const {
    showPreview,
    showDCDrag, setShowDCDrag,
    showDCCalendar, setShowDCCalendar,
    showNewEvent, setShowNewEvent,
  } = useAlertHelpers

	const dispatch = useDispatch();

  return (
    <View style={{
			width: deviceWidth,
			height: deviceHeight,
			backgroundColor: '#1e1e1e',
			zIndex: 20,
			position: 'absolute',
		}}>
			<View style={{
				flexDirection: 'row',
				alignItems: 'center',
				justifyContent: 'space-between',
			}}>
				<TouchableOpacity
					onPress={() => setShowNewEvent(false)}
				>
					<Text style={{
						
					}}>
						Cancel
					</Text>
				</TouchableOpacity>
			</View>
    </View>
  );
};

export default NewEvent;
