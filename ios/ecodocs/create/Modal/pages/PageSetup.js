import { Text, TouchableOpacity, View } from "react-native"
import { useUniversalState } from "../../../../Context"
import SlideUp from "../../../../universalComponents/SlideUp"

const PageSetup = () => {
  const {
    deviceWidth,
    deviceHeight,
    getResponsiveWidth,
    getResponsiveHeight,
  } = useUniversalState()


  return (
    <SlideUp>
      {true && true &&
        <>
          <Text>
            Page Setup
          </Text>
          <TouchableOpacity>
            <Text>
              Orientation
            </Text>
          </TouchableOpacity>
          <TouchableOpacity>
            <Text>
              Paper Size
            </Text>
          </TouchableOpacity>
          <TouchableOpacity>
            <Text>
              Margins
            </Text>
          </TouchableOpacity>
        </>
      }
      {false && 
        <>
          <Text>
            Page Size
          </Text>
          <TouchableOpacity>
            <Text>
              Letter
            </Text>
          </TouchableOpacity>
          <TouchableOpacity>
            <Text>
              Legal
            </Text>
          </TouchableOpacity>
          <TouchableOpacity>
            <Text>
              A4
            </Text>
          </TouchableOpacity>
        </>
      }
      {false &&
        <>
          <Text>
            Margins
          </Text>
          <TouchableOpacity>
            <Text>
              Default
            </Text>
          </TouchableOpacity>
          <TouchableOpacity>
            <Text>
              Narrow
            </Text>
          </TouchableOpacity>
          <TouchableOpacity>
            <Text>
              Wide
            </Text>
          </TouchableOpacity>
          <TouchableOpacity>
            <Text>
              Custom
            </Text>
          </TouchableOpacity>
        </>
      }
    </SlideUp>
  )
}

export default PageSetup