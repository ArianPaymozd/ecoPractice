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
import { closeUnsorted, replaceSelectedProjectLocation } from "../../../../slices/projectRenderSlice";
import ItemDelete from "./Popups/ItemDelete";
import TwoPhotoDisplay from "../../../../../ecoUI/TwoPhotoDisplay";
import ItemOptions from "./Popups/ItemOptions";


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
    setShowMainNav
  } = useGlobalState()

	const {
		unsortedData,
		openMoveUnsortedData,
		selectedProjectLocation, 
		openUnsortedSlideUp,
		openUnsortedData, 




		handleToggleMoveDropdown,

	} = useProjectHelpers;

	const helpers = useUnsortedHelpers(useProjectHelpers);

	const {
		showSelectorTab, setShowSelectorTab,
		selectedItems, setSelectedItems,
		deletingSelectedItems, setDeletingSelectedItems,
		showDropdown, setShowDropdown,
		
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
			{!showSelectorTab ?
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
							onPress={() => {dispatch(closeUnsorted());}}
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
						onPress={() => {setShowSelectorTab(true); setShowMainNav(false)}}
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
				}}>
					<TouchableOpacity
						onPress={() => {setShowSelectorTab(false); setShowMainNav(true)}}
						style={{
							marginTop: getResponsiveHeight(60),
							paddingHorizontal: getResponsiveWidth(16),
						}}
					>
						<EcoX />
					</TouchableOpacity>
					{
						selectedItems.length > 0 &&

						<TouchableOpacity
							onPress={() => {setShowDropdown(true); setShowMainNav(false)}}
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
				height: getResponsiveHeight(600),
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
						{unsortedData.map((data, idx) => {
							let stationImageLinks = []
							let docs = null
							if (data.stationID) {
								const stationImages = images.filter((image) => image.stationID === data.stationID);
								stationImageLinks = stationImages.map((image) => image.imageLink);
							} else { 
								docs = projectDocs.find((doc) => doc.formID === data.formID).image;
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
										data.numDirections > 1 ? (
											stationImageLinks.length > 0 ? (
												<>
													<TwoPhotoDisplay
														height={68}
														width={129}
														frontImage={stationImageLinks[0]}
														backImage={stationImageLinks[1]}
														backBottom={35}
														backLeft={0}
														frontTop={35}
														frontLeft={42}
													/>
													<Text style={{
														color: '#F1F1F1',
														fontSize: getResponsiveHeight(14),
														fontFamily: 'Poppins-Medium',
														marginTop: getResponsiveHeight(12),
													}}>
														{data.stationName}
													</Text>
												</>
											) : (
												<>
													<TwoPhotoDisplay
														height={68}
														width={129}
														images={false}
														backBottom={35}
														backLeft={0}
														frontTop={35}
														frontLeft={42}
													/>
													<Text style={{
														color: '#F1F1F1',
														fontSize: getResponsiveHeight(14),
														fontFamily: 'Poppins-Medium',
														marginTop: getResponsiveHeight(12),
													}}>
														{data.stationName}
													</Text>
												</>
											)
										) : stationImageLinks.length > 0 ? (
											<View style={{
												flexDirection: 'column',
											}}>
												<Image
													style={{
														height: getResponsiveHeight(90),
														width: getResponsiveWidth(170),
														borderRadius: 1,
														backgroundColor: '#afafaf',
													}}
													source={{ uri: stationImageLinks[0] }}
												/>
												<Text style={{
													color: '#F1F1F1',
													fontSize: getResponsiveHeight(14),
													fontFamily: 'Poppins-Medium',
													marginTop: getResponsiveHeight(12),
												}}>
													{data.stationName}
												</Text>
											</View>
										) : (
											<View style={{
												flexDirection: 'column',
											}}>
												<View
													style={{
														height: getResponsiveHeight(90),
														width: getResponsiveWidth(170),
														borderRadius: 1,
														backgroundColor: '#afafaf',
														alignItems: 'center',
														justifyContent: 'center',
													}}
												/>
													<Text style={{
														color: '#F1F1F1',
														fontSize: getResponsiveHeight(14),
														fontFamily: 'Poppins-Medium',
														marginTop: getResponsiveHeight(12),
													}}>
														{data.stationName}
													</Text>
											</View>
										)
									) : ( 
										docs.image ? (
											<>
												<Image 
														style={{
														height: getResponsiveHeight(208),
														width: getResponsiveWidth(171),
													}}
													source={{ uri: docs.image }}
												/>
											</>
										) : (
											<>
												<Image 
														style={{
														height: getResponsiveHeight(208),
														width: getResponsiveWidth(171),
														backgroundColor: '#afafaf',
													}}
												/>
											</>
										)
									)}
								</View>
							);
						})}
					</View>
				</Pressable>
			</ScrollView>

			{
				showSelectorTab && selectedItems.length <= 0 ?

				<View style={{
					flex: 1,
					justifyContent: 'flex-end',
					alignItems: 'center',
				}}>
					<View style={{
						backgroundColor: 'rgba(0, 0, 0, .83)',
						borderTopRightRadius: 5,
						borderTopLeftRadius: 5,
						paddingTop: getResponsiveHeight(16),
						paddingBottom: getResponsiveHeight(28),
						alignItems: 'center',
						justifyContent: 'center',
						width: '100%',
						paddingHorizontal: getResponsiveWidth(16),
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
							paddingBottom: getResponsiveHeight(28),
							paddingHorizontal: getResponsiveWidth(16),
							alignItems: 'center',
							justifyContent: 'center',
							width: '100%',
							position: 'relative',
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
							{selectedItems.length} Item(s) Selected
						</Text>
		
						<TouchableOpacity
							style={{
								position: 'absolute',
								right: getResponsiveWidth(16), 
								transform: [{ translateY: -7 }], 
							}}
							onPress={() => {setDeletingSelectedItems(true)}}
						>
							<EcoTrash />
						</TouchableOpacity>
					</View>
				</View>
			}

			
			{
				deletingSelectedItems && <ItemDelete useUnsortedHelpers={helpers} />
			}
			{
				openUnsortedSlideUp && <ItemOptions useUnsortedHelpers={helpers} />
			}
			{
				openMoveUnsortedData &&
					<Picker 
						toggler={handleToggleMoveDropdown}
						name = 'Select Project Location'
						selected={selectedProjectLocation}
						set={dispatch(replaceSelectedProjectLocation(selectedProjectLocation))}
						//wood this work...

					/>
			}
			
		</View>
	);
}

export default UnsortedDataPage; 