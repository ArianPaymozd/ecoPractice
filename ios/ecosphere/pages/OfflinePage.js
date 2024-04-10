import { Text, View } from "react-native";
import { useUniversalState } from "../../Context";

const Offline = () => {
    const { deviceHeight, deviceWidth, getResponsiveWidth, getResponsiveHeight } = useUniversalState()
    return (
        <View
            style={{
                height: deviceHeight,
                width: deviceWidth,
                top: 0,
                left: 0,
                position: 'absolute',
                zIndex: 1000000,
                backgroundColor: '#1e1e1e',
                paddingHorizontal: getResponsiveWidth(16),
            }}
        >
            <Text
                style={{
                    fontFamily: 'Poppins-SemiBold',
                    fontSize: getResponsiveHeight(26),
                    marginTop: getResponsiveHeight(290),
                    color: "#F1F1F1",
                }}
            >
                Oh no! You currently don’t have internet connection.
            </Text>
            <Text
                style={{
                    fontFamily: 'Poppins-Regular',
                    fontSize: getResponsiveHeight(15),
                    marginTop: getResponsiveHeight(48),
                    color: "#F1F1F1",
                }}
            >
                Please have EcoAnalytics™ opened before going offline to access your account and have your changes saved locally.
            </Text>
            <Text
                style={{
                    fontFamily: 'Poppins-Regular',
                    fontSize: getResponsiveHeight(15),
                    marginTop: getResponsiveHeight(20),
                    color: "#F1F1F1",
                }}
            >
                Close and reopen the app to restart the process.
            </Text>
        </View>
    )
}

export default Offline;