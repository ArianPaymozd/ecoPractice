import { Text, View, TouchableOpacity } from "react-native"
import SlideUp from "../../../universalComponents/SlideUp"
import useModalHelpers from "./useModalHelpers"
import Versions from "./pages/Versions"
import Export from "./pages/Export"

import EcoFav from '../../assets/icons/EcoFav.svg'

const Modal = () => {
  const {
    getResponsiveWidth,
    getResponsiveHeight,
  } = useUniversalState()

  const helpers = useModalHelpers()

  const {
    showVersionControl, setShowVersionControl,
    showExport, setShowExport,
    showUpload, setShowUpload,
    showAssignDocument, setShowAssignDocument,
    showShareTemplate, setShowShareTemplate,
    isFavorite, setIsFavorite
  } = helpers

  return (
    <>
      <SlideUp>
        <View>
          <Text>Document Name</Text>
          <Text style={{marginTop: getResponsiveHeight(4)}}>Last modified: {}</Text>

          <TouchableOpacity onPress={() => isFavorite ? setIsFavorite(false) : setIsFavorite(true)} style={{flexDirection: 'row'}}>
            <EcoFav stroke={isFavorite ? '#FDCC0D' : '#c4c4c4'} />
            <Text style={{marginLeft: getResponsiveWidth(22)}}>Favorite</Text>
          </TouchableOpacity>
          
          <TouchableOpacity onPress={() => setShowUpload(true)}>
            <Text>Upload Document</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => setShowVersionControl(true)}>
            <Text>Version Control</Text>
          </TouchableOpacity>


          <TouchableOpacity onPress={() => setShowAssignDocument(true)}>
            <Text>Assign Document/Assignment Status</Text>
          </TouchableOpacity>


          <TouchableOpacity onPress={() => setShowExport(true)}>
            <Text>Export Teammate Response</Text>
          </TouchableOpacity>


          <TouchableOpacity onPress={() => setShowShareTemplate(true)}>
            <Text>Share Template</Text>
          </TouchableOpacity>

        </View>
      </SlideUp>
      {
        showVersionControl && <Versions useModalHelpers={helpers} />
      }
      {
        showExport && <Export useModalHelpers={helpers} />
      }
      {
        showUpload && <Upload useModalHelpers={helpers} />
      }
    </>
  )
}

export default Modal