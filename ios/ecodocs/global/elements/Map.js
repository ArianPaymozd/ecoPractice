import { Text, TextInput, View, Pressable, TouchableOpacity, Image, Platform } from "react-native"
import HighlightableText from "../../create/Canvas/tools/HighlightableText"
import { useUniversalState } from "../../../Context"
import { get } from "react-native/Libraries/TurboModule/TurboModuleRegistry"
import EcoRetry from '../../assets/icons/EcoRetry.svg'
import MapView, { Marker, PROVIDER_DEFAULT, PROVIDER_GOOGLE } from 'react-native-maps';
import { useRef, useState } from 'react';
import * as Location from 'expo-location';


const Map = ({element, handler}) => {
  const {
    deviceHeight,
    deviceWidth,
    getResponsiveWidth,
    getResponsiveHeight,
  } = useUniversalState()

  const mapRef = useRef(null)
  const [curMapCoord, setCurMapCoord] = useState([])

  const getMapScreenshot = async () => {
    let { status } = await Location.requestForegroundPermissionsAsync();
    if (!status) return
    let location = await Location.getCurrentPositionAsync({accuracy: 6});

    const { latitude, longitude } = location.coords;
    setCurMapCoord([latitude, longitude])

    mapRef.current.fitToCoordinates([{ latitude: latitude, longitude: longitude }], {
      edgePadding: {
        top: 240,
        right: 40,
        bottom: 140,
        left: 40,
      },
    });

    const screenshot = await mapRef.current.takeSnapshot({
      width: getResponsiveWidth(358),
      height: getResponsiveHeight(201),
      format: 'png',
      region: {
        latitude: latitude,
        longitude: longitude,
        latitudeDelta: 0.001,
        longitudeDelta: 0.001,
      },
      quality: 1,
      result: 'file', 
    });

    handler(element.elementID, screenshot)
  }
	
	return (
    <>
    <View style={{ opacity: 0, left: deviceWidth, position: 'absolute' }}>
      <MapView
        style={{
          width: element.required ? "97%" : "100%",
          height: '100%',
        }} provider={Platform.OS === 'ios' ? PROVIDER_DEFAULT : PROVIDER_GOOGLE} mapType='satellite' ref={(ref) => (mapRef.current = ref)}>
        <Marker coordinate={curMapCoord  ? { latitude: curMapCoord[0], longitude: curMapCoord[1] } : { latitude: 0, longitude: 0 }} />
      </MapView>
    </View>
		{!element.answer_image ? (
			<Pressable
				onPress={() => getMapScreenshot()}
				style={{
					paddingVertical: getResponsiveHeight(10),
					borderWidth: 2.25,
					borderColor: '#76B1CC',
					borderRadius: 4,
					width: getResponsiveWidth(178),
					alignItems: 'center',
				}}
			>
				<Text
					style={{
						fontFamily: 'Inter',
						fontSize: getResponsiveHeight(14),
						color: '#76B1CC',
						fontWeight: '600',
					}}
				>
					Retrieve Location
				</Text>
			</Pressable>
		) : (
      <>
      <View>
       <Image 
          source={{uri: typeof element.answer_image === "string" ? element.answer_image : element.answer_image.uri}}
          style={{
            width: getResponsiveWidth(358),
            height: getResponsiveHeight(201),
          }}
        />
        <View style={{
          marginTop: getResponsiveHeight(16),
          justifyContent: 'space-between',
          alignItems: 'center',
          flexDirection: 'row', 
        }}>
          <Text>
            {curMapCoord[0]}, {curMapCoord[1]}
          </Text>
          <TouchableOpacity
            onPress={() => getMapScreenshot()}
            style={{
              marginLeft: getResponsiveWidth(12),
            }}
          >
            <EcoRetry />
          </TouchableOpacity>
        </View>
      </View>
      </>
		)}
  </>
	)
}

export default Map