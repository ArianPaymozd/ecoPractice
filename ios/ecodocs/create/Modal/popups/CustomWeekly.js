import React, { useContext, useEffect, useRef, useState } from 'react';
import { 
    Text, 
    TouchableOpacity, 
    View, 
    TextInput, 
    Pressable,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
  } from "react-native"
  import { useUniversalState } from "../../../../Context"
	import { useGlobalState } from "../../../Context";
  // import { ScrollView } from 'react-native-gesture-handler';
  import SlideUp from "../../../../universalComponents/SlideUp"
  
  import EcoCheck from '../../../assets/icons/EcoCheck.svg';
  import EcoTagsPlus from '../../../assets/icons/EcoTagsPlus.svg';
  import EcoClearAll from '../../../../assets/EcoClearAll.svg';
  import EcoDeleteTick from '../../../assets/icons/EcoDeleteTick.svg';
  import SvgButton from "../../../../ecoUI/SvgButton";
	import EcoArrow from '../../../assets/icons/EcoArrow.svg';
	import { useDispatch } from "react-redux";
	import { replaceCustomFrequency, closeCustomRepeat,} from "../../../slices/docsDataSlice";
	import {Picker} from '@react-native-picker/picker'

  
  const CustomWeekly = ({useModalHelpers}) => {
		const [showFrequency, setShowFrequency] = useState(false)
		const [showDay, setShowDay] = useState(false)
		const days = [
			'Sunday',
			'Monday',
			'Tuesday',
			'Wednesday',
			'Thursday',
			'Friday',
			'Saturday',
		]
		const [selectedDays, setSelectedDays] = useState([])

    const {
      deviceWidth,
      deviceHeight,
      getResponsiveWidth,
      getResponsiveHeight,
    } = useUniversalState()

		const {
			customFrequency,
			customEvery,

		} = useGlobalState()
  
    const {
			frequencyOptions,



			handleCustomRepeat,


		
  
      styles,
    } = useModalHelpers

		const dispatch = useDispatch()
  
    return (
      <SlideUp 
        zIndex={35} 
        avoid={true} 
        offset={-50}
        //toggler={() => setShowTags(false)}
      >
        <View
          style={{
            paddingHorizontal: getResponsiveWidth(16),
						marginBottom: getResponsiveHeight(48),
          }}
        >
          <View 
            style={{
              flexDirection: 'row', 
              alignItems: 'center',
              marginTop: getResponsiveHeight(20),
          }}>
						<TouchableOpacity
							onPress={() => {
								dispatch(closeCustomRepeat()); 
							}}
						>
							<EcoArrow />
						</TouchableOpacity>
						<Text style={{
							fontSize: getResponsiveHeight(15),
							fontFamily: 'Poppins-SemiBold',
							color: '#f1f1f1',
							marginLeft: getResponsiveWidth(16)
						}}>
							Custom
						</Text>

          </View>
  
          <View style={{
            marginTop: getResponsiveHeight(12),
            marginBottom: getResponsiveHeight(24),
            ...styles.line,
            borderBottomWidth: 1
          }}/>

					<View style={{
						flexDirection: 'row',
						alignItems: 'center',
						justifyContent: 'space-between',
					}}>
						<View style={{
							flexDirection: 'column',
							width: getResponsiveWidth(171),
						}}>
							<Text style={{
								fontSize: getResponsiveHeight(12.5),
								fontFamily: 'Poppins-Medium',
								color: '#ededed',
								marginBottom: getResponsiveHeight(16),
							}}>
								Frequency
							</Text>
							<TouchableOpacity 
								onPress={() => setShowFrequency(true)}
								style={{
									flexDirection: 'row',
									alignItems: 'center',
									justifyContent: 'space-between',
									paddingBottom: getResponsiveHeight(8),
									borderBottomWidth: 1,
									borderBottomColor: '#717171',
								}}
							>
								<Text style={{
									fontSize: getResponsiveHeight(14),
									fontFamily: 'Poppins-Regular',
									color: '#cccccc',
								}}>

									{customFrequency}
								</Text>
								<EcoArrow 
									transform={[{rotate: '270deg'}]}
									height={getResponsiveHeight(12)}
								/>
							</TouchableOpacity>
						</View>

						<View style={{
							flexDirection: 'column',
							width: getResponsiveWidth(171),
						}}>
							<Text style={{
								fontSize: getResponsiveHeight(12.5),
								fontFamily: 'Poppins-Medium',
								color: '#ededed',
								marginBottom: getResponsiveHeight(16),
							}}>
								Every
							</Text>
							<TouchableOpacity 
								onPress={() => setShowDay(true)}
								style={{
									flexDirection: 'row',
									alignItems: 'center',
									justifyContent: 'space-between',
									paddingBottom: getResponsiveHeight(8),
									borderBottomWidth: 1,
									borderBottomColor: '#717171',
								}}
							>
								<Text style={{
									fontSize: getResponsiveHeight(14),
									fontFamily: 'Poppins-Regular',
									color: '#cccccc',
								}}>
									{customEvery > 1 ? 'weeks' : 'week'}
								</Text>
								<EcoArrow 
									transform={[{rotate: '270deg'}]}
									height={getResponsiveHeight(12)}
								/>
							</TouchableOpacity>
						</View>
					</View>

					<View style={{
						flexDirection: 'column',
					}}>
						<Text style={{
							fontSize: getResponsiveHeight(12.5),
							fontFamily: 'Poppins-Medium',
							color: '#ededed',
							marginBottom: getResponsiveHeight(16),
						}}>
							Day of the week
						</Text>
						{days.map((day, index) => () => {
							return (
								<TouchableOpacity
									onPress={() => {
										setSelectedDays([...selectedDays, day]);
										handleCustomRepeat();
									}}
									style={{
										flexDirection: 'row',
										alignItems: 'center',
										justifyContent: 'space-between',
										paddingVertical: getResponsiveHeight(8),
										borderWidth: 1,
										borderColor: '#5d5d5d',
										paddingHorizontal: getResponsiveWidth(12),
									}}
								>
									<Text style={{
										fontSize: getResponsiveHeight(13),
										fontFamily: 'Poppins-Regular',
										color: '#f1f1f1',
									}}>
										{day}
									</Text>
									{selectedDays.includes(day) && <EcoCheck />}
								</TouchableOpacity>
							)
						})}
					</View>
					
        </View>

				{showFrequency && 
					<Picker
						name='Frequency'
						items={frequencyOptions}
						selected={customFrequency}
						toggler={setShowFrequency}
						set={handleCustomRepeat}
					/>
				}
				
				
				{showDay &&
					<Picker
						selectedValue={selectedEvery}
						onValueChange={(itemValue, itemIndex) =>
							setSelectedEvery(itemValue)
						}
						itemStyle={{
							fontSize: getResponsiveHeight(14),
							fontFamily: 'Poppins-Regular',
							color: '#cccccc',
						}}
					>
						{
							Array(52).fill().map((_, i) => {
								return (
									<Picker.Item label={`${i + 1} day${i === 0 ? "" : "s"}`} value={i + 1} key={i} />
								)
							})
						}
					</Picker>
				}
        
      </SlideUp>
  
    )
  }
  
  export default CustomWeekly