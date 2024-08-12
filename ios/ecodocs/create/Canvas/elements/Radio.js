const Radio = ({selected, element}) => {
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
                <View
                  style={{
                    height: element.height,
                    width: element.width,
                    borderRadius: 50,
                    padding: 1,
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  {element.radio && <View
                    style={{
                      height: element.height - 2,
                      width: element.width - 2,
                      borderRadius: 50,
                      backgroundColor: "blue",
                    }}
                  />}
                </View>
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
                <View
                  style={{
                    height: element.height,
                    width: element.width,
                    borderRadius: 50,
                    padding: 1,
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  {element.radio && <View
                    style={{
                      height: element.height - 2,
                      width: element.width - 2,
                      borderRadius: 50,
                      backgroundColor: "blue",
                    }}
                  />}
                </View>
              </View>
          }
        </View>
      </GestureDetector>
    </>
  )
}

export default Radio