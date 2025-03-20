import { Image, ScrollView, Pressable, Text, Touchable, TouchableOpacity, View } from "react-native"
import { useUniversalState } from "../../../../Context"
import EcoBackArrow from '../../../../assets/EcoBackArrow.svg';
import EcoEdit from '../../../assets/icons/EcoEdit.svg';
import EcoCheck from '../../../assets/icons/EcoCheck.svg';
import { useGlobalState } from "../../../Context";
import Animated, { FadeIn, FadeOut, SlideInDown, SlideOutDown } from "react-native-reanimated";
import CalendarPicker from "react-native-calendar-picker";
import SlideUp from "../../../../universalComponents/SlideUp";
import SvgButton from "../../../../ecoUI/SvgButton";
import EcoButton from "../../../../ecoUI/EcoButton";
import Popup from "../../../../ecoUI/Popup";
import Reassign from "../popups/Reassign";
import Picker from "../../../../universalComponents/Picker";
import { openAssignPopup, openVersionSelection, closeVersionSelection } from "../../../slices/docsDataSlice";
import { useDispatch } from "react-redux";
import EcoCameraModeAlbum from "../../../assets/icons/EcoCameraModeAlbum.svg";


const NewAssign = ({useModalHelpers}) => {
  const {
    deviceWidth,
    deviceHeight,
    getResponsiveWidth,
    getResponsiveHeight,
    roles,
    surveys,
    timeConverter,
    isTablet,
    getResponsiveTabletHeight, 
    getResponsiveTabletWidth,
  } = useUniversalState()

  const {
    docInfo,
    setShowModal,
		selectedVersion,
		showVersionSelection,
		assignList,
   } = useGlobalState()

  
  const {
    modalDoc,
    setShowAssignDocument,
    assignmentStatus, setAssignmentStatus,  
    showDatePicker, setShowDatePicker,
    assignDueDate, setAssignDueDate,
    showReassign, setShowReassign,
    replaceSurveyID, setReplaceSurveyID,
    replaceRole, setReplaceRole,
		modalVersions, setModalVersions,



    handleCreateSurvey,
    handleSetSurveyDate,
		handleAssignList,


    styles,
  } = useModalHelpers

	const dispatch = useDispatch()

  return (
		<View style={{
			height: deviceHeight,
			width: deviceWidth,
			position: 'absolute',
			top: 0,
			left: 0,
			backgroundColor: '#1E1E1E',
			zIndex: 30,
			paddingHorizontal: getResponsiveWidth(16),
		}}>
			<View style={{
				flexDirection: 'row',
				justifyContent: 'space-between',
				alignItems: 'center',
				marginTop: getResponsiveHeight(52),
			}}>
				<Text style={{
					fontSize: getResponsiveHeight(15),
					fontFamily: 'Poppins-Medium',
					color: '#f1f1f1',
				}}>
					Assign
				</Text>

				<TouchableOpacity 
					onPress={() => dispatch(openVersionSelection())}
					style={{
						flexDirection: 'row',
						justifyContent: 'space-between',
						alignItems: 'center',
					}}
				>
					<Text style={{
						fontSize: getResponsiveHeight(13),
						fontFamily: 'Poppins-Regular',
						color: '#f1f1f1',
						marginRight: getResponsiveWidth(8),
					}}>
						{selectedVersion ? `Ver:${' '}${timeConverter(selectedVersion.createdOn).date + ' ' + timeConverter(selectedVersion.createdOn).time}` 
						: //not sure if i want modaldoc or last ver user was on
						`Ver:${' '}${timeConverter(modalDoc.lastModified).date}${' '}${timeConverter(modalDoc.lastModified).time}`
						}
						{/* {console.log('uhmmmm', selectedVersion)} */}
					</Text>
					
					<EcoBackArrow 
						width={getResponsiveWidth(8)}
						height={getResponsiveHeight(10)}
						transform={[{rotate: '270deg'}]}
					/>
				</TouchableOpacity>

			</View>

			<View>
				<ScrollView 
					showsVerticalScrollIndicator={true}
					indicatorStyle="white"
					style={{
						marginTop: getResponsiveHeight(12),
						height: getResponsiveHeight(617                                                                                                                                                                                                                                                                                                                                                                                                      ),
					}}
				>
					<Pressable>
							{roles.map((role, index) => {

								const curSurvey = surveys.find(survey => survey.userEmail === role.email && survey.formID === selectedVersion.formID && survey.versionID === selectedVersion.versionID)
								const inAssignList = assignList.some(assign => assign === role)
								{console.log('surveys', surveys)}
								{console.log('selectedver', selectedVersion)}
								return <View style={{
									borderBottomWidth: 1,
									borderBottomColor: 'rgba(204,204,204,0.24)',
								}}>
									<View style={{
										flexDirection: 'row',
										justifyContent: 'space-between',
										alignItems: 'center',
										paddingVertical: getResponsiveHeight(12),
									}}>
										<View style={{
											flexDirection: 'row',
										}}>
											{role.pfp ?
												<Image 
													source={{uri: role.pfp}}
													style={{
														borderRadius: 9999,
														width: isTablet ? getResponsiveTabletWidth(42) : getResponsiveWidth(32),
														height: isTablet ? getResponsiveTabletHeight(42) : getResponsiveHeight(32),
													}}
												/>
												:
												<View style={{
													borderRadius: 9999,
													width: isTablet ? getResponsiveTabletWidth(42) : getResponsiveWidth(32),
													height: isTablet ? getResponsiveTabletHeight(42) : getResponsiveHeight(32),
													backgroundColor: '#4b4b4b',
													alignItems: 'center',
													justifyContent: 'center',
												}}>
													<EcoCameraModeAlbum 
														width={getResponsiveWidth(14)}
														height={getResponsiveHeight(14)}
														stroke={'#cccccc'}
													/>
												</View>
											}
											<View style={{
												flexDirection: 'column',
												justifyContent: 'center',
												marginLeft: getResponsiveWidth(14),
											}}>
												<Text style={{
													fontSize: getResponsiveHeight(13),
													fontFamily: 'Poppins-Regular',
													color: '#f1f1f1',
												}}>
													{role.name}
												</Text>
												
												{curSurvey !== undefined && !curSurvey.completed && Date.now() > curSurvey.dueOn &&
													<Text style={{
														marginTop: isTablet ? getResponsiveTabletHeight(4) : getResponsiveHeight(4),
														fontSize: isTablet ? getResponsiveTabletHeight(14) : getResponsiveHeight(11.5),
														color: '#CF6679',
														fontFamily: 'Poppins-Italic',
													}}>
														Past due, incomplete
													</Text>
												}

												{curSurvey !== undefined && curSurvey.completed &&
													<Text style={{
														marginTop: isTablet ? getResponsiveTabletHeight(4) : getResponsiveHeight(4),
														fontSize: isTablet ? getResponsiveTabletHeight(14) : getResponsiveHeight(11.5),
														color: '#b1b1b1',
														fontFamily: 'Poppins-Italic',
													}}>
														Completed: {timeConverter(curSurvey.completedOn).date}
													</Text>
												}

												{curSurvey !== undefined && Date.now() < curSurvey.dueOn && !curSurvey.completed &&
													<Text style={{
														marginTop: isTablet ? getResponsiveTabletHeight(4) : getResponsiveHeight(4),
														fontSize: isTablet ? getResponsiveTabletHeight(14) : getResponsiveHeight(11.5),
														color: '#CF6679',
														fontFamily: 'Poppins-Italic',
													}}>
														Previously assigned, due {timeConverter(curSurvey.dueDate).date}
													</Text>
												}
											</View>
										</View>
										{curSurvey !== undefined && Date.now() > curSurvey.dueOn && !curSurvey.completed ||
											curSurvey !== undefined && curSurvey.completed ||
											curSurvey !== undefined && !curSurvey.completed && Date.now() < curSurvey.dueOn ?
											<TouchableOpacity onPress={() => {
												setReplaceSurveyID(curSurvey.surveyID); 
												setReplaceRole(role); 
												setShowReassign(true)} //update this to add to search box
											}>
												<Text style={{
													fontSize: getResponsiveHeight(12.5),
													fontFamily: 'Poppins-Medium',
													color: '#76B1CC',
												}}>
													Reassign
												</Text>
											</TouchableOpacity>
											: inAssignList ?
											<TouchableOpacity
												onPress={() => handleAssignList(role)}	
											>
												<Text style={{
													fontSize: getResponsiveHeight(12.5),
													fontFamily: 'Poppins-Italic',
													color: '#c0c0c0',
												}}>
													Unassign
												</Text>
												{/* i think ima do an assign list then loop through assign handler */}
											</TouchableOpacity>
											:
											<TouchableOpacity
												onPress={() => handleAssignList(role)}
											>
												<Text style={{
													fontSize: getResponsiveHeight(12.5),
													fontFamily: 'Poppins-Medium',
													color: '#76B1CC',
												}}>
													Assign
												</Text>
											</TouchableOpacity>
										}
									</View>
								</View>
							})}
							
					</Pressable>
				</ScrollView>
			</View>

			<View style={{
				position: 'absolute',
				bottom: 32,
				left: 0,
				width: deviceWidth,
				paddingHorizontal: getResponsiveWidth(16),
			}}>
				<View style={{
					flexDirection: 'row',
					justifyContent: 'space-between',
				}}>
					<EcoButton 
						subtext={'Cancel'}
						borderColor='#707070'
						border={true}
						width={171}
						borderRadius={4}
						paddingVertical={6}
						onPress={() => {dispatch(closeVersionSelection()); setShowModal(false)}}
					/>
					<EcoButton 
						subtext={'Next'}
						color={'#76B1CC'}
						width={171}
						borderRadius={4}
						paddingVertical={6}
						onPress={() => dispatch(openAssignPopup)}
					/>
				</View>
			</View>

		</View>
	)
}

export default NewAssign