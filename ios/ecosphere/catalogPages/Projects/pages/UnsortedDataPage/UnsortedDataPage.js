import { Pressable, Text, Touchable, TouchableOpacity, View } from "react-native";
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
import { closeUnsorted } from "../../../../slices/projectRenderSlice";
import ItemDelete from "./Popups/ItemDelete";

const UnsortedDataPage = ({useProjectHelpers, useCatalogHelpers}) => {
	const {
    getResponsiveHeight,
    getResponsiveWidth,
    deviceHeight,
    deviceWidth,
		projects,
  } = useUniversalState();

	const {
    setShowMainNav
  } = useGlobalState()

	const helpers = useUnsortedHelpers(useCatalogHelpers);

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
							fontSize: getResponsiveHeight(15),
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

			{
				showSelectorTab && selectedItems.length <= 0 ?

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
				showDropdown &&
					<Picker 
						toggler={() => setShowDropdown(false)}
						name = 'Select Project Location'
					/>
			}
			
		</View>
	);
}

export default UnsortedDataPage; 