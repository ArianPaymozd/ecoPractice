import { Keyboard, KeyboardAvoidingView, Platform, Pressable, View, TouchableOpacity } from 'react-native';
import Animated, { FadeIn, FadeOut, SlideInDown, SlideOutDown } from 'react-native-reanimated';
import { useUniversalState } from '../Context';
import * as Device from 'expo-device';
import EcoMore from '../assets/EcoMore';

const Project = ({ name, number, handler, moreHandler, creator, listView }) => {
  const { 
    deviceHeight, 
    deviceWidth, 
    getResponsiveWidth, 
    getResponsiveHeight 
  } = useUniversalState();
  return ( 
    <TouchableOpacity
	  onPress={() => handler}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        zIndex: 100,
				width: Device.deviceType='TABLET' ? getResponsiveWidth(348) : listView ? getResponsiveWidth(358) : getResponsiveWidth(171),
				backgroundColor: 'rgba(90,90,90,0.62)',
				borderRadius: 5,
				paddingHorizontal: Device.deviceType='TABLET' ? getResponsiveWidth(20) : getResponsiveWidth(16),
				flexDirection: 'column',
				paddingVertical: getResponsiveHeight(16),
      }}
    >
			<View style={{
				flexDirection: 'row',
				justifyContent: 'space-between',
				alignItems: 'flex-start',
			}}>
				<Text
					style={{
						color: '#F1F1F1',
						fontSize: Device.deviceType='TABLET' ? getResponsiveHeight(15) : getResponsiveHeight(14),
						fontFamily: 'Poppins-SemiBold',
						width: Device.deviceType='TABLET' ? getResponsiveWidth(291) : listView ? getResponsiveWidth(306) : getResponsiveWidth(119),
					}}
					numberOflines={listView ? 2 : 3}
				>
					{name}
				</Text>
				<TouchableOpacity onPress={() => moreHandler}>
					<EcoMore 
						width={Device.deviceType='TABLET' ? getResponsiveWidth(4.62) : getResponsiveWidth(3.62)}
						height={Device.deviceType='TABLET' ? getResponsiveHeight(20) : getResponsiveHeight(15.67)}
					/>
				</TouchableOpacity>
			</View>
			<Text style={{
				marginTop: getResponsiveHeight(8),
				color: '#cccccc',
				fontSize: Device.deviceType='TABLET' ? getResponsiveHeight(13) : getResponsiveHeight(11),
				fontFamily: 'Poppins-Medium',
			}}
				numberOflines={1}
			>
				{creator}
			</Text>
			<Text style={{
				marginTop: Device.deviceType='TABLET' ? getResponsiveHeight(36) : getResponsiveHeight(4),
				color: '#f1f1f1',
				fontSize: Device.deviceType='TABLET' ? getResponsiveHeight(14) : getResponsiveHeight(12),
				fontFamily: 'Poppins-SemiBold',
			}}
				numberOflines={1}
			>
				{number}
			</Text>
    </TouchableOpacity>
  );
};

export default Project;