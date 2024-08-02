import { Text, View } from "react-native"
import SlideUp from "../../../universalComponents/SlideUp"
import useModalHelpers from "./useModalHelpers"
import Versions from "./pages/Versions"
import Export from "./pages/Export"

const Modal = () => {
  const helpers = useModalHelpers()
  const {
    showVersionControl, setShowVersionControl,
    showExport, setShowExport,
  } = helpers
  return (
    <>
      <SlideUp>
        <View>
          <Text
            style={{
              fontSize: 24,
              fontWeight: 'Poppins-Bold',
              color: 'white',
            }}
          >
            Modal
          </Text>
        </View>
      </SlideUp>
      {
        showVersionControl && <Versions useModalHelpers={helpers} />
      }
      {
        showExport && <Export useModalHelpers={helpers} />
      }
    </>
  )
}

export default Modal