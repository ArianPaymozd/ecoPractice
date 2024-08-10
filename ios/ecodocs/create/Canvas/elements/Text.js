const Text = ({selected, element}) => {
  return (
    <>
      <GestureDetector gesture={drag}>
        <View
          style={{
            height: canvasHeight,
            width: canvasWidth,
            backgroundColor: "white",
            justifyContent: "center",
            alignItems: "center",
            position: "relative",
            transform: [{scale: 1}]
          }}
        >
          {
            selected && selected.elementID === element.elementID ?  <Animated.View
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
                <Text
                  style={{
                    fontFamily: element.fontFamily,
                    fontSize: element.fontSize,
                    color: element.color,
                  }}
                >
                  {element.text}
                </Text>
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
              >
                <Text>
                  {element.text}
                </Text>
              </View>
          }
        </View>
      </GestureDetector>
    </>
  )
}

export default Text