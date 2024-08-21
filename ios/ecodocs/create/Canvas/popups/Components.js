import { TextInput, TouchableOpacity, View } from "react-native"
import SlideUp from "../../../../universalComponents/SlideUp"
import EcoBackArrow from "../../../../assets/EcoBackArrow.svg"
import EcoSearch from "../../../assets/icons/EcoSearch.svg"
import { useUniversalState } from "../../../../Context"


const Components = ({useCanvasHelpers}) => {
  const {
    deviceWidth,
    deviceHeight,
    getResponsiveWidth,
    getResponsiveHeight,
  } = useUniversalState()

  const {
    setShowComponentsSlideup,
  } = useCanvasHelpers

  return (
    <SlideUp toggler={() => setShowComponentsSlideup(false)} zIndex={25}>
      <View
        style={{
          position: 'relative',
          alignItems: 'center',
          flexDirection: 'row',
          marginTop: getResponsiveHeight(24),
        }}
      >
        <TouchableOpacity
        >
          <EcoBackArrow height={getResponsiveHeight(16)} width={getResponsiveWidth(12)} />
        </TouchableOpacity>
        <TextInput 
          style={{
            width: getResponsiveWidth(358),
            height: getResponsiveHeight(40),
            marginLeft: getResponsiveWidth(16),
            paddingLeft: getResponsiveWidth(38),
            fontSize: getResponsiveHeight(14),
            fontFamily: 'Poppins-Regular',
            backgroundColor: '#0D0D0D',
            color: '#F1F1F1',
            borderColor: '#686868',
            borderWidth: 1,
            borderRadius: 4,
          }}
          placeholder='Search'
          placeholderTextColor='#7C7C7C'
        />
        <View
          style={{
            position: 'absolute',
            top: getResponsiveHeight(11),
            left: getResponsiveWidth(40),
          }}
        >
          <EcoSearch height={getResponsiveHeight(18)} width={getResponsiveWidth(18)} />
        </View>
      </View>

    </SlideUp>
  )
}

export default Components