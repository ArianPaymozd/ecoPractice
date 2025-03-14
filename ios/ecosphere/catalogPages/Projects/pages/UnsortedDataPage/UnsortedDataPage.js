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
import { openSelectorMode, closeSelectorMode, openUnsortedArchive, openMoveUnsortedDataAction, openUnsortedDataAction, closeUnsorted, replaceSelectedProjectLocation, replaceUnsortedMoveData } from "../../../../slices/projectRenderSlice";
import ItemDelete from "./Popups/ItemDelete";
import TwoPhotoDisplay from "../../../../../ecoUI/TwoPhotoDisplay";
import ItemOptions from "./Popups/ItemOptions";
import UnsortedPreview from "./UnsortedPreview";



const UnsortedDataPage = ({useProjectHelpers}) => {
	const {
    getResponsiveHeight,
    getResponsiveWidth,
    deviceHeight,
    deviceWidth,
		projects,
		images,
  } = useUniversalState();

	const {
    setShowMainNav, 
		projectDocs,
  } = useGlobalState()

	const {
		unsortedData,
		openMoveUnsortedData,
		selectedProjectLocation, 
		openUnsortedSlideUp,
		openUnsortedData, 
		unsortedSelectBlueFrame,
		unsortedMoveData,
		showUnsortedArchive,
		selectorMode,




		handleSelectUnsortedItem,

	} = useProjectHelpers;

	const helpers = useUnsortedHelpers(useProjectHelpers);

	const {
		deletingSelectedItems, setDeletingSelectedItems,
		showDropdown, setShowDropdown,




		handleToggleBlueFrame,
		handleMultiSelect,
		handleToggleMoveDropdown,
		handleMultiItemMove,
		
	} = helpers;


	const dispatch = useDispatch();

	return (
		<View style={{
			width: deviceWidth,
			height: deviceHeight,
			backgroundColor: '#1e1e1e',
			zIndex: 10,
			position: 'absolute',
		}}>
			{!selectorMode ?
				<View style={{
					flexDirection: 'row',
					alignItems: 'center',
					marginTop: getResponsiveHeight(60),
					justifyContent: 'space-between',
					paddingHorizontal: getResponsiveWidth(16),
				}}>
					<View style={{
						flexDirection: 'row',
						alignItems: 'center',
					}}>
						<SvgButton
							style={{
								marginRight: getResponsiveWidth(20),
							}}
							onPress={() => {
								dispatch(closeUnsorted());}}
						>
							<EcoBack height={getResponsiveHeight(18)} width={getResponsiveWidth(11)}/>
						</SvgButton>

						<Text style={{
							fontSize: getResponsiveHeight(18),
							color: '#F1F1F1',
							fontFamily: 'Poppins-SemiBold',
						}}>
							Unsorted Data 
						</Text>
					</View>
					<TouchableOpacity
						onPress={() => {
							dispatch(openSelectorMode()); 
							setShowMainNav(false)
						}}
					>
						<Text style={{
							fontSize: getResponsiveHeight(16),
							color: '#93DDFF',
							fontFamily: 'Poppins-SemiBold',
						}}>
							Select
						</Text>
					</TouchableOpacity>
				</View>
				:
				<View style={{
					flexDirection: 'row',
					alignItems: 'center',
					justifyContent: 'space-between',
					marginTop: getResponsiveHeight(60),
					paddingHorizontal: getResponsiveWidth(16),
				}}>
					<TouchableOpacity
						onPress={() => {
							dispatch(closeSelectorMode()); 
							setShowMainNav(true);
							dispatch(replaceUnsortedMoveData([]));
						}}
					>
						<EcoX />
					</TouchableOpacity>
					{
						unsortedMoveData.length > 0 &&

						<TouchableOpacity
							onPress={() => {
								dispatch(openMoveUnsortedDataAction());
								setShowMainNav(false)
							}}
						>
							<Text style={{
								fontSize: getResponsiveHeight(15),
								color: '#93DDFF',
								fontFamily: 'Poppins-SemiBold',
							}}>
								Move
							</Text>
						</TouchableOpacity>
					}
				</View>
			}

			<ScrollView style={{
				height: getResponsiveHeight(540),
				paddingHorizontal: getResponsiveWidth(16),
				marginTop: getResponsiveHeight(20),
			}}>
				<Pressable>
					<View style={{
						flexDirection: 'row',
						alignItems: 'center',
						flexWrap: 'wrap',
						justifyContent: 'space-between',
					}}>
						{unsortedData
							.filter(data => data.archived !== true)
							.map((data, idx) => {
								let stationImageLinks = []
								let docs = null
								if (data.stationID) {
									const stationImages = images.filter((image) => image.stationID === data.stationID);
									stationImageLinks = stationImages.map((image) => image.imageLink);
								} else { 
									docs = data
								}
								return (
									<View 
										key={idx}
										style={{
											position: 'relative',
											width: getResponsiveWidth(171),
											marginBottom: getResponsiveHeight(40),
											justifyContent: 'space-between',
										}}
									>
										{data.stationID ? (
											<TouchableOpacity 
												onPress={() => {
													if (!selectorMode) {
														dispatch(openUnsortedDataAction()); 
														handleSelectUnsortedItem(data);
													} else {
														handleMultiSelect(data); 
													}
												}}
												style={{
													flexDirection: 'column',
												}}
											>
												{data.numDirections > 1 ?
													<TwoPhotoDisplay
														height={68}
														width={129}
														frontImage={stationImageLinks[0]}
														backImage={stationImageLinks[1]}
														backBottom={29}
														backLeft={0}
														frontTop={35}
														frontLeft={42}
														mainHeight={104}
														mainWidth={171}
														border={unsortedMoveData.some((item) => item.stationID === data.stationID)}
														onPress={() => {
															if (!selectorMode) {
																dispatch(openUnsortedDataAction()); 
																handleSelectUnsortedItem(data);
															} else {
																handleMultiSelect(data); 
															}
														}}
													/>
													:
													<Image
														style={{
															height: getResponsiveHeight(90),
															width: getResponsiveWidth(170),
															borderRadius: 1,
															borderWidth: 
															(
																unsortedMoveData.some(
																	(item) => item.stationID === data.stationID)
															) ? 3 : 0, 
														borderColor: 
															(
																unsortedMoveData.some(
																	(item) => item.stationID === data.stationID)
															) ? '#76B1CC' : 'transparent',
														}}
														source={{ uri: stationImageLinks[0] }}
													/>
												}
												<Text style={{
													color: '#F1F1F1',
													fontSize: getResponsiveHeight(14),
													fontFamily: 'Poppins-Medium',
													marginTop: getResponsiveHeight(12),
												}}>
													{data.stationName}
												</Text>
											</TouchableOpacity>
										) : 
												<TouchableOpacity 
													onPress={() => {
														if (!selectorMode) {
															dispatch(openUnsortedDataAction()); 
															handleSelectUnsortedItem(data);
														} else {
															handleMultiSelect(data); 
														}
													}}
													style={{
														flexDirection: 'column',
														borderWidth: 
															(
																unsortedMoveData.some(
																	(item) => item.formID === data.formID)
															) ? 3 : 0, 
														borderColor: 
															(
																unsortedMoveData.some(
																	(item) => item.formID === data.formID)
															) ? '#76B1CC' : 'transparent',
													}}
												>
													{docs.image && <Image 
															style={{
															maxWidth: getResponsiveWidth(171),
															aspectRatio: docs.width / docs.height,
														}}
														source={{ uri: docs.image }}
													/>}
													{!docs.image && <View 
															style={{
															aspectRatio: docs.width / docs.height,
															maxWidth: getResponsiveWidth(171),
															backgroundColor: "white"
														}}
														source={{ uri: docs.image }}
													/>}
													<Text style={{
														color: '#F1F1F1',
														fontSize: getResponsiveHeight(14),
														fontFamily: 'Poppins-Medium',
														marginTop: getResponsiveHeight(12),
													}}>
														{data.formName}
													</Text>
												</TouchableOpacity>}
									</View>
								);
							})
						}
					</View>
				</Pressable>
			</ScrollView>

			{
				selectorMode && unsortedMoveData.length === 0 ?

				<View style={{
					flex: 1,
					justifyContent: 'flex-end',
					alignItems: 'center',
				}}>
					<View style={{
						backgroundColor: '#222222',
						borderTopRightRadius: 5,
						borderTopLeftRadius: 5,
						paddingTop: getResponsiveHeight(16),
						paddingBottom: getResponsiveHeight(32),
						alignItems: 'center',
						justifyContent: 'center',
						width: '100%',
						paddingHorizontal: getResponsiveWidth(16),
						borderTopWidth: 0.5,
						borderColor: '#5a5a5a',
					}}>
						<Text style={{
							fontSize: getResponsiveHeight(15),
							color: '#F1F1F1',
							fontFamily: 'Poppins-Medium',
						}}>
							Select Items
						</Text>
					</View>
				</View>
				:
				<View
					style={{
						flex: 1,
						justifyContent: 'flex-end',
						alignItems: 'center',
					}}
				>
					<View
						style={{
							backgroundColor: '#222222',
							borderTopRightRadius: 5,
							borderTopLeftRadius: 5,
							paddingTop: getResponsiveHeight(16),
							paddingBottom: getResponsiveHeight(36),
							paddingHorizontal: getResponsiveWidth(16),
							alignItems: 'center',
							justifyContent: 'center',
							width: '100%',
							position: 'relative',
							borderTopWidth: 0.5,
							borderColor: '#5a5a5a',
						}}
					>
						<Text
							style={{
								fontSize: getResponsiveHeight(15),
								color: '#F1F1F1',
								fontFamily: 'Poppins-Medium',
								textAlign: 'center',
								width: '100%', 
							}}
						>
							{unsortedMoveData.length} Item(s) Selected
						</Text>
		
						<TouchableOpacity
							style={{
								position: 'absolute',
								right: getResponsiveWidth(16), 
								transform: [{ translateY: -10 }], 
							}}
							onPress={() => {dispatch(openUnsortedArchive()); setShowMainNav(false)}}
						>
							<EcoTrash />
						</TouchableOpacity>
					</View>
				</View>
			}

			
			{
				openUnsortedData &&
				<UnsortedPreview useProjectHelpers={useProjectHelpers} />
			}
			{
				showUnsortedArchive &&
				<ItemDelete useProjectHelpers={useProjectHelpers} useUnsortedHelpers={helpers}/>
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
					set={handleMultiItemMove}
				/>
			}

			
		</View>
	);
}

export default UnsortedDataPage; 