import { Pressable, Text, Touchable, TouchableOpacity, View, Image, } from "react-native";
import useUnsortedHelpers from "./useUnsortedHelpers";
import { useUniversalState } from "../../../../../Context";
import EcoBack from '../../../../assets/icons/EcoBack.svg';
import EcoMore from '../../../../assets/icons/EcoMore.svg';
import EcoX from '../../../../assets/x.svg';
import EcoTrash from '../../../../assets/icons/EcoRecycleBin.svg';
import EcoDropDownArrow from '../../../../assets/icons/EcoDropDownArrow.svg';
import { ScrollView } from "react-native-gesture-handler";
import Picker from "../../../../../universalComponents/Picker";
import { useGlobalState } from "../../../../Context";
import { useDispatch } from "react-redux";
import SvgButton from "../../../../../ecoUI/SvgButton";
import { closeUnsortedDataAction } from "../../../../slices/projectRenderSlice";
import ItemDelete from "./Popups/ItemDelete";
import TwoPhotoDisplay from "../../../../../ecoUI/TwoPhotoDisplay";

const UnsortedPreview = ({useProjectHelpers, useCatalogHelpers}) => {
	const {
		getResponsiveHeight,
		getResponsiveWidth,
		deviceHeight,
		deviceWidth,
		projects,
		images,
	} = useUniversalState();

	const {
		setShowMainNav
	} = useGlobalState()

	const helpers = useUnsortedHelpers(useCatalogHelpers);

	const {
		
	} = helpers;

	const {
		selectedUnsortedItem,
	} = useProjectHelpers;

	const dispatch = useDispatch();

	return (
		<View style={{
			width: deviceWidth,
			height: deviceHeight,
			backgroundColor: '#1e1e1e',
			zIndex: 10,
			position: 'absolute',
			paddingHorizontal: getResponsiveWidth(16),
		}}>
			<View style={{
				flexDirection: 'row',
				alignItems: 'center',
				marginTop: getResponsiveHeight(60),
				justifyContent: 'space-between',
			}}>
				<View style={{
					flexDirection: 'row',
					alignItems: 'center',
				}}>
					<SvgButton
						style={{
							marginRight: getResponsiveWidth(20),
						}}
						onPress={() => {dispatch(closeUnsortedDataAction());}}
					>
						<EcoBack height={getResponsiveHeight(18)} width={getResponsiveWidth(11)}/>
					</SvgButton>

					<Text style={{
						fontSize: getResponsiveHeight(18),
						color: '#F1F1F1',
						fontFamily: 'Poppins-SemiBold',
					}}>
						{selectedUnsortedItem.stationID ? selectedUnsortedItem.stationName : selectedUnsortedItem.formName} 
						{console.log('selected', selectedUnsortedItem)}
					</Text>
				</View>
				<View style={{
					flexDirection: 'row',
					alignItems: 'center',
				}}>
					<TouchableOpacity
						onPress={() => {}}
					>
						<Text style={{
							fontSize: getResponsiveHeight(16),
							color: '#93DDFF',
							fontFamily: 'Poppins-SemiBold',
							marginRight: getResponsiveWidth(20),
						}}>
							Move
						</Text>
					</TouchableOpacity>
					<SvgButton
              hitSlop={getResponsiveHeight(10)}
              onPress={() => {}}
            >
              <EcoMore 
							/>
          </SvgButton>
				</View>
			</View>

			<View style={{
				marginTop: getResponsiveHeight(40),
			}}>

			</View>
	</View>
	);
}

export default UnsortedPreview;