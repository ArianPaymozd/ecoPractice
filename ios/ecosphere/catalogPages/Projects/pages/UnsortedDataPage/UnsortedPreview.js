import { Pressable, Text, Touchable, TouchableOpacity, View, Image, } from "react-native";
import useUnsortedHelpers from "./useUnsortedHelpers";
import { useUniversalState } from "../../../../../Context";
import EcoBack from '../../../../assets/icons/EcoBack.svg';
import EcoMore from '../../../../assets/icons/EcoMore.svg';
import { useGlobalState } from "../../../../Context";
import { useDispatch } from "react-redux";
import SvgButton from "../../../../../ecoUI/SvgButton";
import { closeUnsortedDataAction, openUnsortedSlideUpAction, closeUnsortedSlideUpAction,} from "../../../../slices/projectRenderSlice";
import ItemOptions from "./Popups/ItemOptions";
import ItemRename from "./Popups/ItemRename";
import ItemDelete from "./Popups/ItemDelete";

const UnsortedPreview = ({useProjectHelpers}) => {
	const {
		getResponsiveHeight,
		getResponsiveWidth,
		deviceHeight,
		deviceWidth,
		images,
	} = useUniversalState();

	const {
		setShowMainNav
	} = useGlobalState()

	const {
		selectedUnsortedItem,
		selectedUnsortedItemData, 
		openMoveUnsortedData,
		openUnsortedSlideUp,
		showUnsortedRename,
		showUnsortedArchive,




		handleSelectUnsortedItem,
	} = useProjectHelpers;

	const helpers = useUnsortedHelpers(useProjectHelpers);

	//add unsorted helpers here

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
              onPress={() => {
								dispatch(openUnsortedSlideUpAction());
								setShowMainNav(false);
				
							}}
            >
              <EcoMore 
								height={getResponsiveHeight(20)}
								width={getResponsiveWidth(10)}
							/>
          </SvgButton>
				</View>
			</View>

			<View style={{
				marginTop: getResponsiveHeight(40),
				flexDirection: 'row',
				alignItems: 'center',
				flexWrap: 'wrap',
				justifyContent: 'space-between',
			}}>
				{selectedUnsortedItem.stationID && selectedUnsortedItemData.length > 1 ? (
					selectedUnsortedItemData.map((image, idx) => {
						return (
							<Image
								style={{
									height: getResponsiveHeight(90),
									width: getResponsiveWidth(170),
									borderRadius: 1,
								}}
								source={{ uri: image }}
							/>
						);
					})
				) : (
					<Image
						style={{
							height: getResponsiveHeight(190),
							width: getResponsiveWidth(358),
							borderRadius: 1,
						}}
						source={{ uri: selectedUnsortedItemData[0] }}
					/>
				)}
				{selectedUnsortedItem.formID &&
					<Image
					style={{
						height: getResponsiveHeight(463),
						width: getResponsiveWidth(358),
						borderRadius: 1,
					}}
					source={{ uri: selectedUnsortedItemData[0] }}
				/>
				}
			</View>
			{
				openUnsortedSlideUp && <ItemOptions useUnsortedHelpers={helpers} />
			}
			{
				showUnsortedRename && <ItemRename useProjectHelpers={useProjectHelpers}/>
			}
			{
				showUnsortedArchive && <ItemDelete useProjectHelpers={useProjectHelpers} useUnsortedHelpers={helpers} />
			}
	</View>
	);
}

export default UnsortedPreview;