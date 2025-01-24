import { Dimensions, Image, Text, Touchable, TouchableOpacity, View } from "react-native"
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
    isTablet, 
    getResponsiveTabletWidth, 
    getResponsiveTabletHeight, 
	} = useUniversalState()

  const { 
    invalid,
    selected, setSelected,
    selectedText, setSelectedText,
    setMoving,




    dragStyles,


    handleEditElement,
    handleSelectElement,
    handleSelectImage,
  } = useCanvasHelpers
  



  return (
    <>
			<AnimatedItem element={element} index={index} useCanvasHelpers={useCanvasHelpers}>
				{
          element.image === null && 
          <TouchableOpacity
            onPress={() => handleSelectImage(element.elementID)}
            onPressIn={() => setMoving(true)}
            onPressOut={() => setMoving(false)}
            style={{
              width: "100%",
              height: "100%",
              justifyContent: 'center',
              alignItems: 'center',
              borderColor: '#a5a5a5',
              borderWidth: 1, 
              borderRadius: 2,
            }}
          >
            <EcoMissingImage 
             height={isTablet ? getResponsiveTabletHeight(28) : getResponsiveHeight(32)}
              width={isTablet ? getResponsiveTabletWidth(28) : getResponsiveWidth(32)}
            />
            <Text style={{
							fontSize: isTablet ? getResponsiveTabletHeight(13) : getResponsiveHeight(13.5),
							color: "#a5a5a5",
							marginTop: isTablet ? getResponsiveTabletHeight(12) : getResponsiveHeight(12),
						}}>
							Select to add image
						</Text>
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
          </TouchableOpacity>
        }
        {
          element.image !== null && 
          <View>
            <Image
              source={{uri: typeof element.image === "string" ? element.image : element.image.uri}}
              style={{
                width: "100%",
                height: "100%",
              }}
            />
          </View>
        }
			</AnimatedItem>
    </>
  )
}

export default ImageComponent