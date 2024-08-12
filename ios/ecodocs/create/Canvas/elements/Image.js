const Image = ({selected, element}) => {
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
                <Image source={{uri: element.uri}} style={{width: element.width, height: element.height}}/>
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
              <Image source={{uri: element.uri}} style={{width: element.width, height: element.height}}/>
              </View>
          }
        </View>
      </GestureDetector>
    </>
  )
}

export default Image