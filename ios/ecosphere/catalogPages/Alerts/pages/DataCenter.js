import { Pressable, Text, TouchableOpacity, View } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { gridArea } from '../../../../layoutHelpers';
import { useUniversalState } from '../../../../Context';
import { useGlobalState } from '../../../Context';
import EcoExpand from '../../../assets/icons/EcoExpand.svg';
import { useDispatch } from 'react-redux';
import useAlertHelpers from '../useAlertHelpers';
import { openDCDrag, closeDCDrag } from '../../../slices/projectRenderSlice';



const DataCenter = ({useProjectHelpers}) => {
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
		showDCDrag,
	} = useProjectHelpers;

	const helpers = useAlertHelpers(useProjectHelpers);

  const {

  } = helpers

	const dispatch = useDispatch();

  return (
    <View style={{
			width: deviceWidth,
			height: deviceHeight,
			backgroundColor: '#1e1e1e',
			zIndex: 10,
			position: 'absolute',
		}}>
			<View style={{
				flexDirection: 'row',
				alignItems: 'center',
				paddingHorizontal: getResponsiveWidth(16),
				marginTop: getResponsiveHeight(52),
			}}>
				<Text style={{
					fontSize: getResponsiveHeight(17),
					fontFamily: 'Poppins-SemiBold',
					color: '#F1F1F1',
					marginRight: getResponsiveWidth(8),
				}}>
					Data Center
				</Text>
				<TouchableOpacity onPress={() =>
					showDCDrag ? dispatch(closeDCDrag()) : dispatch(openDCDrag())
				}>
					<EcoExpand />
				</TouchableOpacity>
			</View>
			<View style={{
				marginTop: getResponsiveHeight(24),
			}}>
				<ScrollView style={{
					width: deviceWidth,
					height: getResponsiveHeight(700)
				}}>
					<Pressable>
						<View>

						</View>
					</Pressable>
				</ScrollView>
			</View>
			
    </View>
  );
};

export default DataCenter;
