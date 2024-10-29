import { Dimensions, Image, Text, TouchableOpacity, View } from "react-native"
import { TextInput } from "react-native-gesture-handler"
import Animated from "react-native-reanimated"
import { useUniversalState } from "../../../../Context"
import DimentionAdjusters from "../tools/DimentionAdjusters"
import HighlightableText from "../tools/HighlightableText"
import AnimatedItem from "../tools/AnimatedItem"
import EcoMissingImage from "../../../assets/icons/EcoMissingImage.svg"

const ImageComponent = ({element, index, useCanvasHelpers}) => {

	const {
		getResponsiveWidth,
    getResponsiveHeight,
	} = useUniversalState()

  const { 
    invalid,
    selected, setSelected,
    selectedText, setSelectedText,




    dragStyles,


    handleEditElement,
    handleSelectElement,
    handleSelectImage,
  } = useCanvasHelpers
  



  return (
    <>
			<AnimatedItem element={element} index={index} useCanvasHelpers={useCanvasHelpers}>
        {console.log('image.js', element)}
				{
          !element.uri?.length && 
          <View
            style={{
              width: "100%",
              height: "100%",
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <EcoMissingImage />
            {/* <TouchableOpacity
              style={{
                backgroundColor: "#76B1CC",
                width: "30%",
                height: "30%",
                borderRadius: 50,
                justifyContent: 'center',
                alignItems: 'center',
              }}
              onPress={() => handleSelectImage(element.elementID)
              // onPress={() => setShowComponentsSlideup(true)
              }
            >
              <EcoPlus 
                width={getResponsiveWidth(22)} 
                height={getResponsiveHeight(22)}
              />
            </TouchableOpacity> */}
          </View>
        }
        {
          element.uri?.length > 0 && 
          <Image
            source={{uri: element.uri}}
            style={{
              width: "100%",
              height: "100%",
            }}
          />
        }
			</AnimatedItem>
    </>
  )
}

export default ImageComponent