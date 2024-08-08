import { Text, TouchableOpacity, View, Pressable } from "react-native"
import { useUniversalState } from "../../../../Context"

import EcoBackArrow from '../../../../assets/EcoBackArrow.svg';
import EcoUpload from '../../../assets/icons/EcoUpload.svg'

const DocUpload = ({useTemplateHelpers}) => {
  const {
    deviceWidth,
    deviceHeight,
    getResponsiveWidth,
    getResponsiveHeight,
  } = useUniversalState()

  const {
    setShowDocUpload,
    handleSelectDocument
  } = useTemplateHelpers
  

  return (
    <View
      style={{
        height: deviceHeight,
        width: deviceWidth,
        position: 'absolute',
        top: 0,
        left: 0,
        backgroundColor: '#1E1E1E',
      }}
    >
      <View style={{alignItems: 'center', flexDirection: 'row'}}>
        <Pressable onPress={() => setShowDocUpload(false)}>
          <EcoBackArrow />
        </Pressable>
        <Text style={{fontSize: getResponsiveHeight(20), color: '#f1f1f1', fontFamily: "Poppins-SemiBold", marginLeft: getResponsiveWidth(20)}}>Upload Document</Text>
      </View>

      <Text style={{marginLeft: getResponsiveWidth(44), fontSize: getResponsiveHeight(13), color: "#ededed", fontFamily: 'Poppins'}}>Upload a PDF document to parse onto a template.</Text>

      <TouchableOpacity onPress={() => handleSelectDocument()}>
        <View>
          <EcoUpload />
          <Text>Upload Document</Text>
        </View>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => handleSelectDocument()}>
        <Text>Upload Document</Text>
      </TouchableOpacity>
    </View>
  )
}

export default DocUpload