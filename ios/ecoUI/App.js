import { Keyboard, KeyboardAvoidingView, Platform, Pressable, View, TouchableOpacity } from 'react-native';
import Animated, { FadeIn, FadeOut, SlideInDown, SlideOutDown } from 'react-native-reanimated';
import { useUniversalState } from '../Context';
import * as Device from 'expo-device';
import EcoBlackPlus from '../assets/EcoBlackPlus';
import EcoBlackArrow from '../assets/EcoBlackArrow';

const App = ({ appName, count, handler, color }) => {
  const { 
    deviceHeight, 
    deviceWidth, 
    getResponsiveWidth, 
    getResponsiveHeight 
  } = useUniversalState();
  return ( 
    <TouchableOpacity
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        zIndex: 100,
				width: Device.deviceType='TABLET' ? getResponsiveWidth(348) : getResponsiveWidth(171),
				backgroundColor: {color},
				borderRadius: 5,
				paddingHorizontal: Device.deviceType='TABLET' ? getResponsiveWidth(24) : getResponsiveWidth(16),
				flexDirection: 'column',
				paddingVertical: Device.deviceType='TABLET' ?  getResponsiveHeight(20) : getResponsiveHeight(16),
      }}
    >
			<View style={{
				flexDirection: 'row',
				justifyContent: 'space-between',
				alignItems: 'center',
			}}>
				<Text
					style={{
						color: '#1e1e1e',
						fontSize: Device.deviceType='TABLET' ? getResponsiveHeight(18) : getResponsiveHeight(16),
						fontFamily: 'Poppins-SemiBold',
						width: Device.deviceType='TABLET' ? getResponsiveWidth(291) : getResponsiveWidth(95),
					}}
				>
					{appName}
				</Text>
				<TouchableOpacity 
					onPress={() => handler}
					style={{
						borderRadius: 7, 
						backgroundColor: '#f6f6f6',
						justifyContent: 'center',
						alignItems: 'center',
						padding: Device.deviceType='TABLET' ? getResponsiveHeight(10) : getResponsiveHeight(9)
					}}
				>
					<EcoBlackPlus 
						width={Device.deviceType='TABLET' ? getResponsiveWidth(13) : getResponsiveWidth(10)}
						height={Device.deviceType='TABLET' ? getResponsiveHeight(13) : getResponsiveHeight(10)}
					/>
				</TouchableOpacity>
			</View>

			<View style={{
				flexDirection: 'row',
				justifyContent: 'space-between',
				alignItems: 'center',
				marginTop: Device.deviceType='TABLET' ? getResponsiveHeight(44): getResponsiveHeight(40),
			}}> 
				<Text style={{
					color: '#1e1e1e',
					fontSize: Device.deviceType='TABLET' ? getResponsiveHeight(16) : getResponsiveHeight(13),
					fontFamily: 'Poppins-Medium',
				}}
				>
					Items:{' '} 
						<Text style={{
							fontFamily: 'Poppins-Bold',
						}}>
							{count}
						</Text>
				</Text>
				<EcoBlackArrow
					width={Device.deviceType='TABLET' ? getResponsiveWidth(7) : getResponsiveWidth(5)}
					height={Device.deviceType='TABLET' ? getResponsiveHeight(14) : getResponsiveHeight(10)}
				/>
			</View>
    </TouchableOpacity>
  );
};

export default App;