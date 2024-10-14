import { Image, Pressable, ScrollView, Text, TouchableOpacity, View } from "react-native"
import { useUniversalState } from "../../../../Context"
import { useGlobalState } from "../../../Context"

import EcoBackArrow from '../../../../assets/EcoBackArrow.svg';
import EcoArrowV2 from '../../../assets/icons/EcoArrowV2.svg';
import EcoEye from '../../../assets/icons/EcoEye.svg';

const VersionPreview = ({useModalHelpers}) => {
  const {
    deviceWidth,
    deviceHeight,
    getResponsiveWidth,
    getResponsiveHeight,
    timeConverter,
  } = useUniversalState()

  const {
    docInfo,
  } = useGlobalState()

  const {
    setShowVersionControl,
    docVersionDates, setDocVersionDates,
    modalVersions, setModalVersions,
    previewVersion, setPreviewVersion,
    showPreviewVersion, setShowPreviewVersion,
    showLoadVersion, setShowLoadVersion,



    handleLoadVersion,


    styles,
  } = useModalHelpers

  return (
    <View
      style={{
        height: deviceHeight,
        width: deviceWidth,
        position: 'absolute',
        top: 0,
        left: 0,
        // justifyContent: 'center',
        // alignItems: 'center',
        backgroundColor: '#1E1E1E',
        paddingHorizontal: getResponsiveWidth(16),
        zIndex: 30,
      }}
    >
      <View style={{
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: getResponsiveHeight(76),
        justifyContent: 'space-between',
      }}>
        <View style={{
          flexDirection: 'row',
          alignItems: 'center',
        }}>
          <TouchableOpacity onPress={() => {setShowPreviewVersion(false); setPreviewVersion(null)}}>
            <EcoBackArrow />
          </TouchableOpacity>
          <Text
            style={{
              ...styles.headerText,
              fontSize: getResponsiveHeight(18),
              marginLeft: getResponsiveWidth(16),
            }}
          >
            Version Preview
          </Text>
        </View>

        <TouchableOpacity
          onPress={() => handleLoadVersion()}
        >
        <Text
          style={{
            fontSize: getResponsiveHeight(14),
            color: '#93ddff',
            fontFamily: 'Poppins-SemiBold',
          }}
        >
          Load
        </Text>
      </TouchableOpacity>
      </View>

      <Text style={{
        ...styles.description,
        color: '#cccccc',
        fontSize: getResponsiveHeight(13),
        marginLeft: getResponsiveWidth(27),
        marginTop: getResponsiveHeight(8),
      }}>
        Last Updated:{' '}
        <Text style={{
          fontFamily: 'Poppins-Medium',
          color: '#f1f1f1'
        }}>
          {timeConverter(previewVersion.createdOn).date}
          {" "}
          ({timeConverter(previewVersion.createdOn).time} PDT)
        </Text>
      </Text>
      <TouchableOpacity
        style={{
          position: 'absolute',
          right: getResponsiveWidth(16),
          top: getResponsiveHeight(73),
        }}
        onPress={() => setShowLoadVersion(true)}
      >
        <Text
          style={{
            fontFamily: 'Poppins-Medium',
            fontSize: getResponsiveHeight(14),
            marginLeft: getResponsiveWidth(28),
            marginTop: getResponsiveHeight(8),
            color: '#76B1CC',
          }}
        >
          Load
        </Text>
      </TouchableOpacity>

      {
        previewVersion.image &&
        <Image
          source={{ uri: previewVersion.image }}
          style={{
            height: getResponsiveHeight(463),
            width: getResponsiveWidth(359),
            marginTop: getResponsiveHeight(57),
          }}
        />
      }
      {
        !previewVersion.image &&
        <View
          style={{
            height: getResponsiveHeight(463),
            width: getResponsiveWidth(359),
            marginTop: getResponsiveHeight(57),
            backgroundColor: '#F1F1F1',
          }}
        />
      }

    </View>
  )
}

export default VersionPreview