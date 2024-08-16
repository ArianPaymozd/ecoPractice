import { Text, View, TouchableOpacity } from "react-native"
import { useUniversalState } from '../../../Context';
import SlideUp from "../../../universalComponents/SlideUp"
import useModalHelpers from "./useModalHelpers"
import Versions from "./pages/Versions"
import Export from "./pages/Export"
import Upload from "./pages/Upload"
import Assign from "./pages/Assign"
import Share from "./popups/Share"
import Tags from "./popups/Tags"
import Rename from "./popups/Rename"
import Archive from "./popups/Archive"
import Clear from "./popups/Clear"

import EcoFav from '../../assets/icons/EcoFav.svg'
import EcoUpload from '../../assets/icons/EcoUpload.svg'
import EcoVersion from '../../assets/icons/EcoVersion.svg'
import EcoAssign from '../../assets/icons/EcoAssign.svg'
import EcoExport from '../../assets/icons/EcoExport.svg'
import EcoShare from '../../assets/icons/EcoShare.svg'
import EcoTag from '../../assets/icons/EcoTag.svg'
import EcoEdit from '../../assets/icons/EcoEdit.svg'
import EcoArchive from '../../assets/icons/EcoArchive.svg'
import { useGlobalState } from "../../Context";

const Modal = ({useCreateHelpers}) => {
  const {
    getResponsiveWidth,
    getResponsiveHeight,
  } = useUniversalState()

  const {
    setShowModal
  } = useCreateHelpers

  const helpers = useModalHelpers()

  const {
    showVersionControl, setShowVersionControl,
    showExport, setShowExport,
    showUpload, setShowUpload,
    showAssignDocument, setShowAssignDocument,
    showShareTemplate, setShowShareTemplate,
    showTags, setShowTags,
    showRename, setShowRename,
    showArchive, setShowArchive,
    isFavorite, setIsFavorite,
    showClearPopup, setShowClearPopup,

    handleSelectDocument,

    styles,
  } = helpers

  return (
    <>
      <SlideUp toggler={() => setShowModal(false)} zIndex={20}>
        <View 
          style={{
            paddingHorizontal: getResponsiveWidth(16),
          }}>
          <Text style={{
            fontSize: getResponsiveHeight(16), 
            ...styles.modalText, 
            marginTop: getResponsiveHeight(28)}}>
              Document Name
          </Text>

          <Text style={{
            marginTop: getResponsiveHeight(12), 
            fontSize: getResponsiveHeight(13), 
            ...styles.subtext}}>
              Last modified:
          </Text>

          <View style={{
            borderBottomColor: 'rgba(204,204,204,0.6)', 
            borderBottomWidth: getResponsiveWidth(1),
            marginTop: getResponsiveHeight(16)}}></View>

          <TouchableOpacity 
            onPress={() => isFavorite ? setIsFavorite(false) : setIsFavorite(true)} 
            style={{flexDirection: 'row', marginTop: getResponsiveHeight(20)}}>
            <EcoFav 
              stroke={isFavorite === true ? '#FDCC0D' : '#c4c4c4'}
              fill={isFavorite === true ? '#FDCC0D' : '#1e1e1e'}
              strokeWidth={1.5} />
            <Text style={{
              marginLeft: getResponsiveWidth(22),
              ...styles.modalText,}}>
                Favorite
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            onPress={() => handleSelectDocument()}
            style={{flexDirection: 'row', marginTop: getResponsiveHeight(28)}}>
            <EcoUpload 
              width={getResponsiveWidth(18)} 
              height={getResponsiveHeight(21.6)} 
              stroke='#cccccc'
              strokeWidth={3}/>
            <Text 
              style={{
                ...styles.modalText,
                marginLeft: getResponsiveWidth(23)
              }}>
                Upload Document
            </Text>
          </TouchableOpacity>

          <TouchableOpacity 
            onPress={() => setShowVersionControl(true)}
            style={{flexDirection: 'row', marginTop: getResponsiveHeight(28)}}>
              <EcoVersion />
            <Text 
              style={{
                ...styles.modalText,
                marginLeft: getResponsiveWidth(21)
              }}>
                Version Control
            </Text>
          </TouchableOpacity>

          <View style={{
            borderBottomColor: 'rgba(204,204,204,0.35)', 
            borderBottomWidth: getResponsiveWidth(1),
            marginTop: getResponsiveHeight(20)}}></View>

          <TouchableOpacity 
            onPress={() => setShowAssignDocument(true)}
            style={{flexDirection: 'row', marginTop: getResponsiveHeight(20)}}>
            <EcoAssign />
            <Text 
              style={{
                ...styles.modalText,
                marginLeft: getResponsiveWidth(19)
              }}>
                Assign Document/Assignment Status
            </Text>
          </TouchableOpacity>

          <TouchableOpacity 
            onPress={() => setShowExport(true)}
            style={{flexDirection: 'row', marginTop: getResponsiveHeight(28)}}>
            <EcoExport />
            <Text 
              style={{
                ...styles.modalText,
                marginLeft: getResponsiveWidth(20)
              }}>
                Export Teammate Response
            </Text>
          </TouchableOpacity>

          <TouchableOpacity 
            onPress={() => setShowShareTemplate(true)}
            style={{flexDirection: 'row', marginTop: getResponsiveHeight(28)}}>
            <EcoShare />
            <Text 
              style={{
                ...styles.modalText,
                marginLeft: getResponsiveWidth(24)
              }}>
                Share Template
            </Text>
          </TouchableOpacity>
          
          <View style={{
            borderBottomColor: 'rgba(204,204,204,0.35)', 
            borderBottomWidth: getResponsiveWidth(1),
            marginTop: getResponsiveHeight(20)}}></View>

          <TouchableOpacity 
            onPress={() => setShowTags(true)}
            style={{flexDirection: 'row', marginTop: getResponsiveHeight(20)}}>
            <EcoTag />
            <Text 
              style={{
                ...styles.modalText,
                marginLeft: getResponsiveWidth(19)
              }}>
                Add/Edit Tags
            </Text>
          </TouchableOpacity>

          <TouchableOpacity 
            onPress={() => setShowRename(true)}
            style={{flexDirection: 'row', marginTop: getResponsiveHeight(28)}}>
            <EcoEdit />
            <Text 
              style={{
                ...styles.modalText,
                marginLeft: getResponsiveWidth(22)
              }}>
                Rename
            </Text>
          </TouchableOpacity>

          <TouchableOpacity 
            onPress={() => setShowArchive(true)}
            style={{flexDirection: 'row', 
            marginTop: getResponsiveHeight(28), 
            marginBottom: getResponsiveHeight(56)}}>
            <EcoArchive />
            <Text 
              style={{
                ...styles.redText, 
                fontSize: getResponsiveHeight(15), 
                marginLeft: getResponsiveWidth(23)}}
              >
                Archive
            </Text>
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
      {
        showAssignDocument && <Assign useModalHelpers={helpers}/>
      }
      {
        showShareTemplate && <Share useModalHelpers={helpers}/>
      }
      {
        showTags && <Tags useModalHelpers={helpers}/>
      }
      {
        showClearPopup && <Clear useModalHelpers={helpers}/>
      }
      {
        showRename && <Rename useModalHelpers={helpers}/>
      }
      {
        showArchive && <Archive useModalHelpers={helpers}/>
      }
    </>
  )
}

export default Modal