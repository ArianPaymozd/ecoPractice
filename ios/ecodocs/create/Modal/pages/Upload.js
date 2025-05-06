import { Text, TouchableOpacity, View } from "react-native"
import { useUniversalState } from "../../../../Context"

import EcoBackArrow from '../../../../assets/EcoBackArrow.svg';
import EcoUpload from '../../../assets/icons/EcoUpload.svg'

const Upload = ({useModalHelpers}) => {
    const {
      deviceWidth,
      deviceHeight,
      getResponsiveWidth,
      getResponsiveHeight,
    } = useUniversalState() 

    const {
      setShowUpload, 
      handleSelectDocument,
    } = useModalHelpers

    return (
        <View
          style={{
            height: deviceHeight,
            width: deviceWidth,
            position: 'absolute',
            top: 0,
            left: 0,
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: '#171717',
            zIndex: 30,
          }}
        >

          <View style={{flexDirection: 'row'}}>
            <TouchableOpacity onPress={() => setShowUpload(false)}>
              <EcoBackArrow />
            </TouchableOpacity>
            <Text>Upload Document</Text>
          </View> 

          <Text>Upload an existing PDF document to parse and replace the current document.</Text>

          <View>
            <EcoUpload stroke={'#f1f1f1'} width={getResponsiveWidth(34.17)} height={getResponsiveHeight(41)}/>
            <Text>Upload Document</Text>
          </View>

          <TouchableOpacity onPress={() => handleSelectDocument()}>
            <Text style={{color: 'white'}}>Upload Document</Text>
          </TouchableOpacity>

        </View>
    )

}

export default Upload