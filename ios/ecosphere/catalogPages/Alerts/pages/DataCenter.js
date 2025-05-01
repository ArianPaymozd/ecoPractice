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



const DataCenter = ({useAlertHelpers}) => {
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
		schedule,
  } = useAlertHelpers

	const dispatch = useDispatch();

  return (
		
    <View style={{
			width: deviceWidth,
			height: deviceHeight,
			backgroundColor: '#171717',
			zIndex: 10,
			position: 'absolute',
		}}>
			<View style={{
				flexDirection: 'row',
				alignItems: 'center',
				paddingHorizontal: getResponsiveWidth(16),
				marginTop: getResponsiveHeight(44),
			}}>
				<Text style={{
					fontSize: getResponsiveHeight(16),
					fontFamily: 'Poppins-SemiBold',
					color: '#F1F1F1',
					marginRight: getResponsiveWidth(8),
				}}>
					Data Center
				</Text>
				{/* <SvgButton onPress={() =>
					setShowDCDrag(!showDCDrag)
				}
				hitSlop={getResponsiveHeight(10)}
				>
					<EcoExpand />
				</SvgButton> */}
			</View>
			<View style={{
				marginTop: getResponsiveHeight(32),
			}}>
				<ScrollView style={{
					width: deviceWidth,
					height: getResponsiveHeight(700)
				}}>
					<Pressable>
						{ !showDCDrag && <DataCenterExpanded useAlertHelpers={useAlertHelpers} /> }
					</Pressable>
				</ScrollView>
			</View>
    </View>
  );
};

export default DataCenter;
