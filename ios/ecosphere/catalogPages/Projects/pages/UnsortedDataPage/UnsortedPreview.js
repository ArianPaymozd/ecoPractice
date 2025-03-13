import { Pressable, Text, Touchable, TouchableOpacity, View, Image, } from "react-native";
import useUnsortedHelpers from "./useUnsortedHelpers";
import { useUniversalState } from "../../../../../Context";
import EcoBack from '../../../../assets/icons/EcoBack.svg';
import EcoMore from '../../../../assets/icons/EcoMore.svg';
import { useGlobalState } from "../../../../Context";
import { useDispatch } from "react-redux";
import SvgButton from "../../../../../ecoUI/SvgButton";
import { replaceSelectedUnsortedItemData, replaceSelectedProjectLocation, closeMoveUnsortedDataAction, openMoveUnsortedDataAction, closeUnsortedDataAction, openUnsortedSlideUpAction, closeUnsortedSlideUpAction,} from "../../../../slices/projectRenderSlice";
import ItemOptions from "./Popups/ItemOptions";
import ItemRename from "./Popups/ItemRename";
import ItemDelete from "./Popups/ItemDelete";
import Picker from "../../../../../universalComponents/Picker";


const UnsortedPreview = ({useProjectHelpers}) => {
	const {
		getResponsiveHeight,
		getResponsiveWidth,
		deviceHeight,
		deviceWidth,
		images,
		projects, 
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
		selectedProjectLocation,




		handleSelectUnsortedItem,

	} = useProjectHelpers;

	const helpers = useUnsortedHelpers(useProjectHelpers);

	const {

		handleMove,
		handleToggleMoveDropdown,

	} = helpers;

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
							marginRight: getResponsiveWidth(16),
						}}
						onPress={() => {
							dispatch(closeUnsortedDataAction());
							dispatch(replaceSelectedUnsortedItemData(null));
						}}
					>
						<EcoBack height={getResponsiveHeight(18)} width={getResponsiveWidth(11)}/>
					</SvgButton>

					<Text style={{
						fontSize: getResponsiveHeight(17),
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
						onPress={() => {
							dispatch(openMoveUnsortedDataAction());
							setShowMainNav(false);
						}}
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

				{selectedUnsortedItem.stationID && selectedUnsortedItemData.length > 1 ? (
					<View style={{
						marginTop: getResponsiveHeight(40),
						flexDirection: 'row',
						alignItems: 'center',
						flexWrap: 'wrap',
						justifyContent: 'space-between',
					}}>
						{selectedUnsortedItemData.map((image, idx) => {
							return (
								<Image
									style={{
										height: getResponsiveHeight(90),
										width: getResponsiveWidth(170),
										borderRadius: 1,
										marginBottom: getResponsiveHeight(16),
										backgroundColor: 'red'
									}}
									source={{ uri: image }}
								/>
							);
						})
						}
					</View>
				) : ( selectedUnsortedItem.stationID && selectedUnsortedItemData.length === 1 ? (
					<>
					<Image
						style={{
							height: getResponsiveHeight(190),
							width: getResponsiveWidth(358),
							borderRadius: 1,
							marginTop: getResponsiveHeight(40),
							backgroundColor: 'pink'
						}}
						source={{ uri: selectedUnsortedItemData[0] }}
					/>
					{console.log('here?', selectedUnsortedItemData)}
					</>
				) : (selectedUnsortedItem.formID ? (
					<Image
						style={{	
							width: getResponsiveWidth(358),
							marginTop: getResponsiveHeight(60),
							backgroundColor: 'white',
							aspectRatio: selectedUnsortedItem.width / selectedUnsortedItem.height,
						}}
						source={{ uri: selectedUnsortedItemData }}
					/>
				) : <>{console.log(selectedUnsortedItemData)}</> ))}
			{
				openUnsortedSlideUp && <ItemOptions useUnsortedHelpers={helpers} />
			}
			{
				showUnsortedRename && <ItemRename useProjectHelpers={useProjectHelpers}/>
			}
			{
				showUnsortedArchive && <ItemDelete useProjectHelpers={useProjectHelpers} useUnsortedHelpers={helpers} />
			}
			{
				openMoveUnsortedData &&
					<Picker 
						toggler={handleToggleMoveDropdown}
						name = 'Select Project Location'
						items={projects.map(project => (
							{label: project.projectName, 
							value: project.projectName
						}))}
						selected={selectedProjectLocation}
						set={handleMove}
					/>
			}
	</View>
	);
}

export default UnsortedPreview;