import { Text, TextInput, Touchable, TouchableOpacity, View } from "react-native"
import HighlightableText from "../../create/Canvas/tools/HighlightableText"
import { useUniversalState } from "../../../Context"
import EcoDraw from '../../assets/icons/EcoDraw.svg'
import Arrow from "../../consume/pages/DrawPage/clipart/Arrow.svg"
import Circle from "../../consume/pages/DrawPage/clipart/Circle.svg"
import Diamond from "../../consume/pages/DrawPage/clipart/Diamond.svg"
import Flower from "../../consume/pages/DrawPage/clipart/Flower.svg"
import Line from "../../consume/pages/DrawPage/clipart/Line.svg"
import Plant from "../../consume/pages/DrawPage/clipart/Plant.svg"
import Rock from "../../consume/pages/DrawPage/clipart/Rock.svg"
import Square from "../../consume/pages/DrawPage/clipart/Square.svg"
import Tree from "../../consume/pages/DrawPage/clipart/Tree.svg"
import Triangle from "../../consume/pages/DrawPage/clipart/Triangle.svg"

import { Path, Svg } from "react-native-svg"

const Drawing = ({element, handler}) => {
  const {
    deviceHeight,
    deviceWidth,
    getResponsiveWidth,
    getResponsiveHeight,
  } = useUniversalState()
  return (
    <TouchableOpacity
      onPress={() => handler(element.elementID)}
      style={{
        width: element.required ? "97%" : "100%",
        height: getResponsiveHeight(390),
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#FFFFFF",
        borderColor: '#c8c8c8',
        borderWidth: 0.25,
      }}
    >
      {!element.paths?.length &&
        <>
          <EcoDraw />
          <Text
            style={{
              color: "#A5A5A5",
              fontSize: getResponsiveHeight(13),
              fontFamily: "Poppins-SemiBold",
            }}
          >
            Tap to Draw
          </Text>
        </>
      }
      {element.paths?.length > 0 &&
        <>
          <Svg height={getResponsiveHeight(390)} width={getResponsiveWidth(358)}>
            {
              element.paths.map((item, index) => (
                <Path
                  key={`path-${index}`}
                  d={item.path}
                  stroke={item.color}
                  fill={'transparent'}
                  strokeWidth={item.width}
                  strokeLinejoin={'round'}
                  strokeLinecap={'round'}
                />
              ))
            }
          </Svg>

          {
            element.paths.filter(i => i.type === "text").map((item, index) => {
              return(
              <View
                key={`text-${index}`}
                style={{
                  position: "absolute",
                  top: item.top,
                  left: item.left,
                  zIndex: item.index,
                  aspectRatio: 40/50,
                  width: item.width,
                  transform: [{rotate: `${item.rotation}deg`}],
                }}
              >
                
                <Text
                  style={{
                    width: "100%",
                    color: "black",
                  }}
                >
                  {item.text}
                </Text>
              </View>
            )})
          }

          {
            element.paths.filter(i => i.type === "arrow").map((item, index) => {
              return(
              <View
                key={`arrow-${index}`}
                style={{
                  position: "absolute",
                  top: item.top,
                  left: item.left,
                  zIndex: item.index,
                  aspectRatio: 40/50,
                  width: item.width,
                  transform: [{rotate: `${item.rotation}deg`}],
                }}
              >
                
                <Arrow
                  height={"100%"}
                  width={"100%"}
                  stroke={"black"}
                />
              </View>
            )})
          }
          {
            element.paths.filter(i => i.type === "circle").map((item, index) => {
              return(
              <View
                key={`circle-${index}`}
                style={{
                  position: "absolute",
                  top: item.top,
                  left: item.left,
                  zIndex: item.index,
                  aspectRatio: 50/50,
                  width: item.width,
                  transform: [{rotate: `${item.rotation}deg`}],
                }}
              >
                
                <Circle
                  height={"100%"}
                  width={"100%"}
                  stroke={"black"}
                />
              </View>
            )})
          }
          {
            element.paths.filter(i => i.type === "diamond").map((item, index) => {
              return(
              <View
                key={`diamond-${index}`}
                style={{
                  position: "absolute",
                  top: item.top,
                  left: item.left,
                  zIndex: item.index,
                  aspectRatio: 50/50,
                  width: item.width,
                  transform: [{rotate: `${item.rotation}deg`}],
                }}
              >
                
                <Diamond
                  height={"100%"}
                  width={"100%"}
                  stroke={"black"}
                />
              </View>
            )})
          }
          {
            element.paths.filter(i => i.type === "flower").map((item, index) => {
              return(
              <View
                key={`flower-${index}`}
                style={{
                  position: "absolute",
                  top: item.top,
                  left: item.left,
                  zIndex: item.index,
                  aspectRatio: 40/53,
                  width: item.width,
                  transform: [{rotate: `${item.rotation}deg`}],
                }}
              >
                
                <Flower
                  height={"100%"}
                  width={"100%"}
                  stroke={"black"}
                />
              </View>
            )})
          }
          {
            element.paths.filter(i => i.type === "plant").map((item, index) => {
              return(
              <View
                key={`plant-${index}`}
                style={{
                  position: "absolute",
                  top: item.top,
                  left: item.left,
                  zIndex: item.index,
                  aspectRatio: 60/47,
                  width: item.width,
                  transform: [{rotate: `${item.rotation}deg`}],
                }}
              >
                
                <Plant
                  height={"100%"}
                  width={"100%"}
                  stroke={"black"}
                />
              </View>
            )})
          }
          {
            element.paths.filter(i => i.type === "rock").map((item, index) => {
              return(
              <View
                key={`rock-${index}`}
                style={{
                  position: "absolute",
                  top: item.top,
                  left: item.left,
                  zIndex: item.index,
                  aspectRatio: 72/45,
                  width: item.width,
                  transform: [{rotate: `${item.rotation}deg`}],
                }}
              >
                
                <Rock
                  height={"100%"}
                  width={"100%"}
                  stroke={"black"}
                />
              </View>
            )})
          }
          {
            element.paths.filter(i => i.type === "square").map((item, index) => {
              return(
              <View
                key={`square-${index}`}
                style={{
                  position: "absolute",
                  top: item.top,
                  left: item.left,
                  zIndex: item.index,
                  aspectRatio: 50/50,
                  width: item.width,
                  transform: [{rotate: `${item.rotation}deg`}],
                }}
              >
                
                <Square
                  height={"100%"}
                  width={"100%"}
                  stroke={"black"}
                />
              </View>
            )})
          }
          {
            element.paths.filter(i => i.type === "tree").map((item, index) => {
              return(
              <View
                key={`tree-${index}`}
                style={{
                  position: "absolute",
                  top: item.top,
                  left: item.left,
                  zIndex: item.index,
                  aspectRatio: 50/50,
                  width: item.width,
                  transform: [{rotate: `${item.rotation}deg`}],
                }}
              >
                
                <Tree
                  height={"100%"}
                  width={"100%"}
                  stroke={"black"}
                />
              </View>
            )})
          }
          {
            element.paths.filter(i => i.type === "triangle").map((item, index) => {
              return(
              <View
                key={`triangle-${index}`}
                style={{
                  position: "absolute",
                  top: item.top,
                  left: item.left,
                  zIndex: item.index,
                  aspectRatio: 46/40,
                  width: item.width,
                  transform: [{rotate: `${item.rotation}deg`}],
                }}
              >
                
                <Triangle
                  height={"100%"}
                  width={"100%"}
                  stroke={"black"}
                />
              </View>
            )})
          }
          {
            element.paths.filter(i => i.type === "line").map((item, index) => {
              return(
              <View
                key={`line-${index}`}
                style={{
                  position: "absolute",
                  top: item.top,
                  left: item.left,
                  zIndex: item.index,
                  aspectRatio: 233/1,
                  width: item.width,
                  transform: [{rotate: `${item.rotation}deg`}],
                }}
              >
                
                <Line
                  height={"100%"}
                  width={"100%"}
                  stroke={"black"}
                />
              </View>
            )})
          }
        </>
      }
    </TouchableOpacity>
  )
}

export default Drawing