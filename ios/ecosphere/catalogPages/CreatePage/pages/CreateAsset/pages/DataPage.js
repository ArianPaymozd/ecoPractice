import {
    Text,
    TextInput,
    TouchableOpacity,
    View,
    Pressable,
  } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';

import { useGlobalState } from '../../../../../Context';
import { useUniversalState } from '../../../../../../Context';

import EcoBack from '../../../../../assets/icons/EcoBack.svg';
import DataSelection from '../../../../../../ecoUI/DataSelection';
import { replaceAppState, replaceDocsCreateType } from '../../../../../../slices/globalValuesSlice';
import { replaceStationID, replaceDocID } from '../../../../../../slices/globalDataSlice';
import { useDispatch } from 'react-redux';
import EcoLocked from '../../../../../../assets/EcoLocked.svg';

const DataPage = ({useCreatePageHelpers}) => {
	const {
		getResponsiveHeight,
		getResponsiveWidth,
		deviceWidth,
		deviceHeight,
		userRole
	} = useUniversalState();

	const {
		setShowCreatePage,
    setPopulateCreatePage,
	} = useGlobalState();

	const {
		setShowDataPage,
		setShowCreateAsset,
		ecosnapPhotoNum, setEcosnapPhotoNum,



		handleCreateOneOffStation,
		handleCreateAsset,

	} = useCreatePageHelpers

	const dispatch = useDispatch();

	return (
		<ScrollView 
			style={{
				width: deviceWidth,
				height: deviceHeight,
				backgroundColor: '#1e1e1e',
				paddingHorizontal: getResponsiveWidth(16),
				zIndex: 100,
			}}
		>
			<Pressable>
				<View style={{
					flexDirection: 'row',
					alignItems: 'center',
					marginTop: getResponsiveHeight(60),
				}}>
					<TouchableOpacity
						onPress={() => setShowCreateAsset(false)}
					>
						<EcoBack />
					</TouchableOpacity>

					<View style={{ 
						flex: 1, 
						alignItems: 'center' 
					}}>
						<Text style={{
							color: '#f1f1f1',
							fontSize: getResponsiveHeight(17),
							fontFamily: 'Poppins-SemiBold',
						}}>
							Select Data Type
						</Text>
					</View>
				</View>

				<View
					style={{
						flexDirection: 'row',
						marginTop: getResponsiveHeight(32),
					}}
				>
					<Text style={{
						color: userRole[`assignedUser_ecoSnap`] !== true ? "#818181" : '#ededed',
						fontSize: getResponsiveHeight(14),
						fontFamily: 'Poppins-SemiBold',
						marginRight: getResponsiveWidth(8),
					}}>
						ECOSNAP
					</Text>
					{userRole[`assignedUser_ecoSnap`] !== true && 
						<EcoLocked
							width={getResponsiveWidth(16)}
							height={getResponsiveHeight(18)}
							stroke={'#818181'}
						/>
					}
				</View>

				<View style={{
					marginTop: getResponsiveHeight(12),
					flexDirection: 'column',
				}}>
					<DataSelection
						dataTitle='8 Photos'
						dataSubtext='Covers directions N, E, S, W, NE, SE, SW, NW'
						onPress={() => {handleCreateAsset('ecosnap', 8);}}
						topValue={true}
					/>
					<DataSelection
						dataTitle='4 Photos'
						dataSubtext='Covers directions N, E, S, W'
						onPress={() => {handleCreateAsset('ecosnap', 4); }}
						middleValue={true}
					/>
					<DataSelection
						dataTitle='1 Photo'
						dataSubtext='Covers any bearing angle'
						onPress={() => {handleCreateAsset('ecosnap', 1)}}
						middleValue={true}
					/>
					<DataSelection
						dataTitle='One-off'
						dataSubtext='A one-time upload of a photo. No future uploads available for this option.'
						onPress={() => {handleCreateOneOffStation(1)}}
						bottomValue={true}
					/>
					{userRole[`assignedUser_ecoSnap`] !== true && <View 
						style={{
							position: 'absolute',
							top: 0,
							left: 0,
							width: "100%",
							height: "100%",
							backgroundColor: 'rgba(0, 0, 0, 0.3)',
						}}
					/>}
				</View>

				<View
					style={{
						flexDirection: 'row',
						marginTop: getResponsiveHeight(32),
					}}
				>
					<Text style={{
						color: userRole[`assignedUser_ecoDocs`] !== true ? "#818181" : '#ededed',
						fontSize: getResponsiveHeight(14),
						fontFamily: 'Poppins-SemiBold',
						marginRight: getResponsiveWidth(8),
					}}>
						ECODOCS
					</Text>
					{userRole[`assignedUser_ecoDocs`] !== true && 
						<EcoLocked
							width={getResponsiveWidth(16)}
							height={getResponsiveHeight(18)}
							stroke={'#818181'}
						/>
					}
				</View>

				<View style={{
					marginTop: getResponsiveHeight(12),
					flexDirection: 'column',
				}}>
					<DataSelection
						dataTitle='Premade Templates'
						dataSubtext='Choose from premade templates from your organization and our global database.'
						onPress={() => {
							setShowCreateAsset(false)
							setPopulateCreatePage(false)
							dispatch(replaceDocID(''));
							dispatch(replaceAppState(2));
							dispatch(replaceDocsCreateType('template'));
							setShowCreatePage(false)
						}}
						topValue={true}
					/>
					<DataSelection
						dataTitle='Blank Template'
						dataSubtext='Start from a fresh new canvas.'
						onPress={() => {
							setShowCreateAsset(false)
							setPopulateCreatePage(false)
							dispatch(replaceDocID(''));
							dispatch(replaceAppState(2));
							dispatch(replaceDocsCreateType('blank'));
							setShowCreatePage(false)
						}}
						bottomValue={true}
					/>
					{userRole[`assignedUser_ecoDocs`] !== true && <View 
						style={{
							position: 'absolute',
							top: 0,
							left: 0,
							width: "100%",
							height: "100%",
							backgroundColor: 'rgba(0, 0, 0, 0.3)',
						}}
					/>}
				</View>

			</Pressable>
		</ScrollView>
	)
}

export default DataPage;