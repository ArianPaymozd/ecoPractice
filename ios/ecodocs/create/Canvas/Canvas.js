import { Text, TouchableOpacity, View } from "react-native"
import useCanvasHelpers from "./useCanvasHelpers"
import { GestureDetector, GestureHandlerRootView } from "react-native-gesture-handler"
import { useUniversalState } from "../../../Context"
import Animated from "react-native-reanimated"
import EcoBackArrow from '../../../assets/EcoBackArrow.svg'
import EcoUndo from '../../assets/icons/EcoUndo.svg'
import EcoRedo from '../../assets/icons/EcoRedo.svg'
import EcoComment from '../../assets/icons/EcoComment.svg'
import EcoSave from '../../assets/icons/EcoSave.svg'
import EcoMore from '../../assets/icons/EcoMore.svg'
import EcoPlus from '../../assets/icons/EcoPlus.svg'
import { useGlobalState } from "../../Context"
import Components from "./popups/Components"
import Page from "./popups/Page"
import Preview from "./pages/Preview"

const Canvas = ({useCreateHelpers}) => {
  const {
    deviceHeight,
    deviceWidth,
    getResponsiveHeight,
    getResponsiveWidth,
 } = useUniversalState()

  const {
    setShowModal,
    } = useCreateHelpers
  
  const helpers = useCanvasHelpers()

  const { 
    showComponentsSlideup, setShowComponentsSlideup,
    showPageSlideup, setShowPageSlideup,
    showPreviewMode, setShowPreviewMode,
    invalid, setInvalid,
    docInfo, setDocInfo,
    moving, setMoving,
    selected, setSelected,




    dragX,
    dragY,




    canvasHeight,
    canvasWidth,
    elementSelection,
    dragStyles,




    drag,




    handleSelectElement,
    handleDropElement,
  } = helpers

  return (
    <>
      <GestureHandlerRootView 
        style={{
          height: deviceHeight,
          width: deviceWidth,
          position: 'absolute',
          top: 0,
          left: 0,
          backgroundColor: '#1E1E1E',
          paddingHorizontal: getResponsiveWidth(16),
        }}
      >
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginTop: getResponsiveHeight(75),
          }}
        >
          <TouchableOpacity>
            <EcoBackArrow width={getResponsiveWidth(12)} height={getResponsiveHeight(18)}/>
          </TouchableOpacity>
          <TouchableOpacity
            style={{
              marginLeft: getResponsiveWidth(165),
            }}
          >
            <EcoUndo width={getResponsiveWidth(22)} height={getResponsiveHeight(18)}/>
          </TouchableOpacity>
          <TouchableOpacity
            style={{
              marginLeft: getResponsiveWidth(24),
            }}
          >
            <EcoRedo width={getResponsiveWidth(22)} height={getResponsiveHeight(18)}/>
          </TouchableOpacity>
          <TouchableOpacity
            style={{
              marginLeft: getResponsiveWidth(24),
            }}
          >
            <EcoComment width={getResponsiveWidth(18)} height={getResponsiveHeight(18)}/>
          </TouchableOpacity>
          <TouchableOpacity
            style={{
              marginLeft: getResponsiveWidth(24),
            }}
          >
            <EcoSave width={getResponsiveWidth(18)} height={getResponsiveHeight(18)}/>
          </TouchableOpacity>
          <TouchableOpacity
            style={{
              marginLeft: getResponsiveWidth(24),
            }}
            onPress={() => setShowModal(true)}
          >
            <EcoMore width={getResponsiveWidth(5)} height={getResponsiveHeight(22)}/>
          </TouchableOpacity>
        </View>
        <View
          style={{
            width: "100%",
            marginTop: getResponsiveHeight(57),
            flexDirection: 'row',
            justifyContent: 'flex-end',
          }}
        >
          <Text
            style={{
              color: "#93DDFF",
              fontSize: getResponsiveWidth(13),
              fontFamily: 'Poppins-SemiBold',
            }}
          >
            Preview Mode
          </Text>
            <TouchableOpacity onPress={() => setShowPreviewMode(true)}>
              <View
                style={{
                  borderRadius: 50,
                  width: getResponsiveWidth(28),
                  height: getResponsiveHeight(16),
                  marginLeft: getResponsiveWidth(12),
                  paddingHorizontal: getResponsiveWidth(2),
                  justifyContent: 'center',
                  alignItems: 'flex-start',
                  borderWidth: 2,
                  borderColor: "#F1F1F1",
                }}
              >
                <View 
                  style={{
                    height: getResponsiveHeight(8),
                    width: getResponsiveWidth(8),
                    borderRadius: 50,
                    borderWidth: 2,
                    borderColor: "#F1F1F1",
                  }}
                />
              </View>
            </TouchableOpacity>
          </View>
        <GestureDetector gesture={drag}>
          <View
            style={{
              height: canvasHeight,
              width: canvasWidth,
              marginTop: getResponsiveHeight(12),
              backgroundColor: "white",
              justifyContent: "center",
              alignItems: "center",
              position: "relative",
              transform: [{scale: 1}]
            }}
          >
            {
              docInfo.map((element, index) => {
                return selected && selected.elementID === element.elementID ?  <Animated.View
                    key={index}
                    style={[{
                      height: element.height,
                      width: element.width,
                      backgroundColor: "black",
                      position: "absolute",
                      borderColor: invalid ? "red" : "blue",
                      top: element.y,
                      left: element.x,
                      borderWidth: 1,
                    }, dragStyles]}
                  >
                  </Animated.View> : 
                  <View
                    key={index}
                    style={{
                      height: element.height,
                      width: element.width,
                      backgroundColor: "black",
                      position: "absolute",
                      borderColor: invalid ? "red" : "blue",
                      top: element.y,
                      left: element.x,
                    }}
                  />
                
                })
            }
          </View>
        </GestureDetector>
        <View
          style={{
            alignItems: 'center',
            justifyContent: 'center',
            marginTop: getResponsiveHeight(48),
            width: "100%"
          }}
        >
          <TouchableOpacity
            style={{
              backgroundColor: "#76B1CC",
              height: getResponsiveHeight(62),
              width: getResponsiveWidth(62),
              borderRadius: 50,
              justifyContent: 'center',
              alignItems: 'center',
            }}
            onPress={() => setShowComponentsSlideup(true)}
          >
            <EcoPlus width={getResponsiveWidth(20)} height={getResponsiveHeight(20)}/>
          </TouchableOpacity>
        </View>
      </GestureHandlerRootView>
      {
        showComponentsSlideup && <Components useCanvasHelpers={helpers}/>
      }
      {
        showPageSlideup && <Page useCanvasHelpers={helpers}/>
      }
      {
        showPreviewMode && <Preview useCanvasHelpers={helpers}/>
      }
    </>
  )
}

export default Canvas