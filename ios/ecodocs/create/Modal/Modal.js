import { Text, View, TouchableOpacity } from "react-native"
import { useUniversalState } from '../../../Context';
import SlideUp from "../../../universalComponents/SlideUp"
import Picker from "../../../universalComponents/Picker";
import useModalHelpers from "./useModalHelpers"
import FindAndReplace from "./popups/FindAndReplace"
import PageSetup from "./popups/PageSetup"
import Versions from "./pages/Versions"
import Export from "./pages/Export"
import TeammateResponse from "./pages/TeammateResponse"
import Upload from "./pages/Upload"
import Assign from "./pages/Assign"
import Share from "./popups/Share"
import Tags from "./popups/Tags"
import Rename from "./popups/Rename"
import Archive from "./popups/Archive"
import ClearTags from "./popups/ClearTags"
import ClearAll from "./popups/ClearAll"
import AssignPopup from './popups/Assign'
import Drawer from "../../../ecoUI/Drawer"
import NewAssign from "./pages/NewAssign";
import NewReassign from "./popups/NewReassign";
import CustomOptions from "./popups/CustomOptions";

import EcoFav from '../../assets/icons/EcoFav.svg'
import EcoUpload from '../../assets/icons/EcoUpload.svg'
import EcoVersion from '../../assets/icons/EcoVersion.svg'
import EcoAssign from '../../assets/icons/EcoAssign.svg'
import EcoExport from '../../assets/icons/EcoExport.svg'
import EcoShare from '../../assets/icons/EcoShare.svg'
import EcoTag from '../../assets/icons/EcoTag.svg'
import EcoEdit from '../../assets/icons/EcoEdit.svg'
import EcoArchive from '../../assets/icons/EcoArchive.svg'
import EcoFindReplace from '../../assets/icons/EcoFindReplace.svg'
import EcoClearAll from '../../assets/icons/EcoClearAll.svg'
import EcoBlankTemplate from '../../assets/icons/EcoBlankTemplate.svg'

import { useGlobalState } from "../../Context";
import VersionPreview from "./pages/VersionPreview";
import LoadVersion from "./popups/LoadVersion";
import Overwrite from "./popups/Overwrite";
import { useDispatch } from "react-redux";
import { openAssign } from "../../slices/docsDataSlice";


const Modal = ({useCanvasHelpers}) => {
  const {
    getResponsiveWidth,
    getResponsiveHeight,
    timeConverter,
    isTablet, 
    getResponsiveTabletWidth,
    getResponsiveTabletHeight, 
  } = useUniversalState()
  const {
    docInfo,
    setShowModal,
    showDocs,
    showVersionSelection,
    selectedVersion,
    showAssignPopup,
    showRepeatSelection,
    selectedRepeat,
    showCustomRepeat,
    showReassign,
    customFrequency,
  } = useGlobalState()

  const helpers = useModalHelpers(useCanvasHelpers)

  const {
    modalDoc,
    repeatOptions,
    showClearAll, setShowClearAll,
    showFindAndReplace, setShowFindAndReplace,
    showPageSetup, setShowPageSetup,
    showVersionControl, setShowVersionControl,
    showExport, setShowExport,
    showUpload, setShowUpload,
    showAssignDocument, setShowAssignDocument,
    showShareTemplate, setShowShareTemplate,
    showTags, setShowTags,
    showRename, setShowRename,
    showArchive, setShowArchive,
    isFavorite, setIsFavorite,
    showClearTagsPopup, setShowClearTagsPopup,
    previewVersion, setPreviewVersion,
    showPreviewVersion, setShowPreviewVersion,
    showLoadVersion, setShowLoadVersion,
    showOverwrite, setShowOverwrite,
    showTeammateResponse, setShowTeammateResponse,
    modalVersions, setModalVersions,
    showAssign, setShowAssign,

    handleSelectDocument,
    handleFavorite,
    handleOpenAssign,
    handleVersionSelection,
    handleToggleVersionDropdown,
    handleLoadVersion,
    handleToggleRepeatDropdown,
    handleRepeatSelection,
    handleSetRule,



    styles,
  } = helpers

  const dispatch = useDispatch()

  return (
    <>
      {!showFindAndReplace && isTablet ? 
        <Drawer
          toggler={() => setShowModal(false)}
          hasTitle={false}
          zIndex={30}
        >
          <View style={{
            flexDirection: 'column',
            marginTop: getResponsiveTabletHeight(24),
            paddingHorizontal: getResponsiveTabletWidth(24),
          }}>
            <Text style={{
              fontFamily: 'Poppins-SemiBold',
              fontSize: getResponsiveTabletHeight(17), 
              color: '#f1f1f1',
            }}>
              {modalDoc.formName}
            </Text>
            <Text style={{
              fontSize: getResponsiveTabletHeight(15), 
              color: '#cccccc',
              marginTop: getResponsiveTabletHeight(8),
              fontFamily: 'Poppins-Italic',
            }}>
              Last modified: {timeConverter(modalDoc.lastModified).date}
            </Text>
          </View>

          <View style={{
            borderBottomColor: 'rgba(204,204,204,0.7)',
            borderBottomWidth: getResponsiveTabletHeight(1),
            marginTop: getResponsiveTabletHeight(20),
            marginBottom: getResponsiveTabletHeight(24),
            paddingHorizontal: getResponsiveTabletWidth(-24)
          }}/>

          {!showDocs &&  
            <View style={{
              paddingHorizontal: getResponsiveTabletWidth(24),
            }}>
              <TouchableOpacity
                hitSlop={getResponsiveHeight(10)}
                onPress={() => setShowClearAll(true)}
                style={{
                  flexDirection: 'row', 
                  alignItems: 'center',
              }}>
                <EcoClearAll 
                  height={getResponsiveTabletHeight(19)}
                  width={getResponsiveTabletWidth(19)}
                />
                <Text style={{
                    ...styles.redText, 
                    fontSize: getResponsiveTabletHeight(16), 
                    marginLeft: getResponsiveTabletWidth(20),
                }}>
                  Clear All
                </Text>
              </TouchableOpacity>

              <TouchableOpacity  
                hitSlop={getResponsiveHeight(10)} 
                onPress={() => setShowFindAndReplace(true)}              
                style={{
                  flexDirection: 'row', 
                  marginTop: getResponsiveTabletHeight(28),
                  alignItems: 'center',
              }}>
                <EcoFindReplace 
                  height={getResponsiveTabletHeight(18)}
                  width={getResponsiveTabletWidth(18)}
                />
                <Text style={{
                  ...styles.modalText, 
                  marginLeft: getResponsiveTabletWidth(23),
                  fontSize: getResponsiveTabletHeight(16),
                }}>
                  Find and Replace
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                hitSlop={getResponsiveHeight(10)} 
                onPress={() => setShowPageSetup(true)}
                style={{
                  flexDirection: 'row', 
                  marginTop: getResponsiveTabletHeight(28),
                  alignItems: 'center',
              }}>
                <EcoBlankTemplate 
                  strokeWidth={1.4}
                  stroke='#c4c4c4'
                  width={getResponsiveWidth(10)}
                  height={getResponsiveHeight(14)}
                />
                <Text style={{
                  ...styles.modalText, 
                  marginLeft: getResponsiveTabletWidth(21),
                  fontSize: getResponsiveTabletHeight(16),
                }}>
                  Page Setup
                </Text>
              </TouchableOpacity>
            </View> 
          } 

          <View style={{
            borderBottomColor: 'rgba(204,204,204,0.7)',
            borderBottomWidth: getResponsiveTabletHeight(1),
            marginTop: getResponsiveTabletHeight(24),
            marginBottom: getResponsiveTabletHeight(24),
          }}/>

          <TouchableOpacity 
            hitSlop={getResponsiveHeight(10)} 
            onPress={() => handleFavorite(modalDoc.formID, modalDoc.favorite)} 
            style={{
              flexDirection: 'row', 
              alignItems: 'center',
              paddingHorizontal: getResponsiveTabletWidth(24),
            }}>
            <EcoFav 
              stroke={modalDoc.favorite === true ? '#FDCC0D' : '#c4c4c4'}
              fill={modalDoc.favorite === true ? '#FDCC0D' : 'transparent'}
              strokeWidth={1.5} 
              height={getResponsiveTabletHeight(20)}
              width={getResponsiveTabletWidth(20)}
            />
            <Text style={{
              marginLeft: getResponsiveTabletWidth(21),
              fontSize: getResponsiveTabletHeight(16),
              ...styles.modalText,}}>
                Favorite
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            hitSlop={getResponsiveHeight(10)} 
            onPress={() => setShowVersionControl(true)}
            style={{
              flexDirection: 'row', 
              marginTop: getResponsiveTabletHeight(28), 
              alignItems: 'center',
              paddingHorizontal: getResponsiveTabletWidth(24),
            }}>
              <EcoVersion 
                height={getResponsiveTabletHeight(20)}
                width={getResponsiveTabletWidth(20)}
              />
            <Text 
              style={{
                ...styles.modalText,
                marginLeft: getResponsiveTabletWidth(21),
                fontSize: getResponsiveTabletHeight(16),
              }}>
                Version Control
            </Text>
          </TouchableOpacity>

          <View style={{
            borderBottomColor: 'rgba(204,204,204,0.7)',
            borderBottomWidth: getResponsiveTabletHeight(1),
            marginTop: getResponsiveTabletHeight(24),
            marginBottom: getResponsiveTabletHeight(24),
          }}/>

          <TouchableOpacity 
            hitSlop={getResponsiveHeight(10)} 
            onPress={() => handleOpenAssign()}
            style={{flexDirection: 'row', paddingHorizontal: getResponsiveTabletWidth(24) ,alignItems: 'center'}}>
            <EcoAssign />
            <Text 
              style={{
                ...styles.modalText,
                marginLeft: getResponsiveTabletWidth(19),
                fontSize: getResponsiveTabletHeight(16),
              }}>
                Assign Document/Assignment Status
            </Text>
          </TouchableOpacity>

          <TouchableOpacity 
            hitSlop={getResponsiveHeight(10)} 
            onPress={() => setShowShareTemplate(true)}
            style={{
              flexDirection: 'row', 
              marginTop: getResponsiveTabletHeight(28), 
              alignItems: 'center',
              paddingHorizontal: getResponsiveTabletWidth(24),
            }}>
            <EcoShare />
            <Text 
              style={{
                ...styles.modalText,
                marginLeft: getResponsiveTabletWidth(22),
                fontSize: getResponsiveTabletHeight(16),
              }}>
                Share Template
            </Text>
          </TouchableOpacity>

          <View style={{
            borderBottomColor: 'rgba(204,204,204,0.7)',
            borderBottomWidth: getResponsiveTabletHeight(1),
            marginTop: getResponsiveTabletHeight(20),
            marginBottom: getResponsiveTabletHeight(24),
          }}/>

          <TouchableOpacity 
            hitSlop={getResponsiveHeight(10)} 
            onPress={() => setShowTags(true)}
            style={{flexDirection: 'row', alignItems: 'center', paddingHorizontal: getResponsiveTabletWidth(24)}}>
            <EcoTag />
            <Text 
              style={{
                ...styles.modalText,
                marginLeft: getResponsiveTabletWidth(19),
                fontSize: getResponsiveTabletHeight(16),
              }}>
                Add/Edit Tags
            </Text>
          </TouchableOpacity>

          <TouchableOpacity 
            hitSlop={getResponsiveHeight(10)} 
            onPress={() => setShowRename(true)}
            style={{
              flexDirection: 'row', 
              marginTop: getResponsiveTabletHeight(28), 
              alignItems: 'center',
              paddingHorizontal: getResponsiveTabletWidth(24),
            }}>
            <EcoEdit 
              height={getResponsiveTabletHeight(20)}
              width={getResponsiveTabletWidth(20)}
            />
            <Text 
              style={{
                ...styles.modalText,
                marginLeft: getResponsiveTabletWidth(21),
                fontSize: getResponsiveTabletHeight(16),
              }}>
                Rename
            </Text>
          </TouchableOpacity>

          <TouchableOpacity 
            hitSlop={getResponsiveTabletHeight(10)} 
            onPress={() => setShowArchive(true)}
            style={{flexDirection: 'row', 
            marginTop: getResponsiveTabletHeight(28), 
            alignItems: 'center',
            paddingHorizontal: getResponsiveTabletWidth(24),
            }}>
            <EcoArchive 
              height={getResponsiveTabletHeight(20)}
              width={getResponsiveTabletWidth(20)}
            />
            <Text 
              style={{
                ...styles.redText, 
                marginLeft: getResponsiveTabletWidth(21),
                fontSize: getResponsiveTabletHeight(16),
              }}
              >
                Archive
            </Text>
          </TouchableOpacity>          

        </Drawer>
        : !showFindAndReplace ?
        <SlideUp toggler={() => setShowModal(false)} zIndex={30}>
          <View 
            style={{
              paddingHorizontal: getResponsiveWidth(16),
            }}>
            <Text style={{
              fontSize: getResponsiveHeight(16), 
              ...styles.modalText, 
              marginTop: getResponsiveHeight(28)}}>
                {modalDoc.formName}
            </Text>

            <Text style={{
              marginTop: getResponsiveHeight(12), 
              fontSize: getResponsiveHeight(13), 
              ...styles.subtext}}>
                {/* Last modified: {timeConverter(modalDoc.lastModified).date} */}

                Last modified: {timeConverter(modalDoc.lastModified).date}
                
            </Text>

            <View style={{
              borderBottomColor: 'rgba(204,204,204,0.6)', 
              borderBottomWidth: getResponsiveWidth(1),
              marginTop: getResponsiveHeight(16)}}></View>

            {!showDocs &&  
              <View>
                <TouchableOpacity
                  hitSlop={getResponsiveHeight(10)}
                  onPress={() => setShowClearAll(true)}
                  style={{
                    flexDirection: 'row', 
                    marginTop: getResponsiveHeight(20),
                    alignItems: 'center',
                }}>
                  <EcoClearAll />
                  <Text style={{
                      ...styles.redText, 
                      fontSize: getResponsiveHeight(15), 
                      marginLeft: getResponsiveWidth(20),
                  }}>
                    Clear All
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity  
                  hitSlop={getResponsiveHeight(10)} 
                  onPress={() => setShowFindAndReplace(true)}              
                  style={{
                    flexDirection: 'row', 
                    marginTop: getResponsiveHeight(28),
                    alignItems: 'center',
                }}>
                  <EcoFindReplace />
                  <Text style={{
                    ...styles.modalText, 
                    marginLeft: getResponsiveWidth(22),
                  }}>
                    Find and Replace
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  hitSlop={getResponsiveHeight(10)} 
                  onPress={() => setShowPageSetup(true)}
                  style={{
                    flexDirection: 'row', 
                    marginTop: getResponsiveHeight(28),
                    alignItems: 'center',
                }}>
                  <EcoBlankTemplate 
                    strokeWidth={1.4}
                    stroke='#c4c4c4'
                    width={getResponsiveWidth(15.83)}
                    height={getResponsiveHeight(21.8)}
                    marginLeft={getResponsiveWidth(2)}
                  />
                  <Text style={{
                    ...styles.modalText, 
                    marginLeft: getResponsiveWidth(24),
                  }}>
                    Page Setup
                  </Text>
                </TouchableOpacity>

                <View style={{
                  borderBottomColor: 'rgba(204,204,204,0.35)', 
                  borderBottomWidth: getResponsiveWidth(1),
                  marginTop: getResponsiveHeight(20)}}></View>
              </View> 
            }

            <TouchableOpacity 
              hitSlop={getResponsiveHeight(10)} 
              onPress={() => handleFavorite(modalDoc.formID, modalDoc.favorite)} 
              style={{flexDirection: 'row', marginTop: getResponsiveHeight(20), alignItems: 'center'}}>
              <EcoFav 
                stroke={modalDoc.favorite === true ? '#FDCC0D' : '#c4c4c4'}
                fill={modalDoc.favorite === true ? '#FDCC0D' : '#171717'}
                strokeWidth={1.5} />
              <Text style={{
                marginLeft: getResponsiveWidth(22),
                ...styles.modalText,}}>
                  Favorite
              </Text>
            </TouchableOpacity>
            
            <>
            {/* <TouchableOpacity 
              onPress={() => setShowOverwrite(true)}
              style={{flexDirection: 'row', marginTop: getResponsiveHeight(28), alignItems: 'center'}}>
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
            </TouchableOpacity> */}

            </>
            <TouchableOpacity 
              hitSlop={getResponsiveHeight(10)} 
              onPress={() => setShowVersionControl(true)}
              style={{flexDirection: 'row', marginTop: getResponsiveHeight(28), alignItems: 'center'}}>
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
              hitSlop={getResponsiveHeight(10)} 
              //onPress={() => handleOpenAssign()}
              onPress = {() => setShowAssign(true)}  
              style={{flexDirection: 'row', marginTop: getResponsiveHeight(20), alignItems: 'center'}}>
              <EcoAssign />
              <Text 
                style={{
                  ...styles.modalText,
                  marginLeft: getResponsiveWidth(19)
                }}>
                  Assign Document/Assignment Status
              </Text>
            </TouchableOpacity>

            {/* <TouchableOpacity 
              onPress={() => setShowExport(true)}
              style={{flexDirection: 'row', marginTop: getResponsiveHeight(28), alignItems: 'center'}}>
              <EcoExport />
              <Text 
                style={{
                  ...styles.modalText,
                  marginLeft: getResponsiveWidth(20)
                }}>
                  Export Teammate Response
              </Text>
            </TouchableOpacity> */}

            <TouchableOpacity 
              hitSlop={getResponsiveHeight(10)} 
              onPress={() => setShowShareTemplate(true)}
              style={{flexDirection: 'row', marginTop: getResponsiveHeight(28), alignItems: 'center'}}>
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
              marginTop: getResponsiveHeight(20)}}
            />

            <TouchableOpacity 
              hitSlop={getResponsiveHeight(10)} 
              onPress={() => setShowTags(true)}
              style={{flexDirection: 'row', marginTop: getResponsiveHeight(20), alignItems: 'center'}}>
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
              hitSlop={getResponsiveHeight(10)} 
              onPress={() => setShowRename(true)}
              style={{flexDirection: 'row', marginTop: getResponsiveHeight(28), alignItems: 'center'}}>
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
              hitSlop={getResponsiveHeight(10)} 
              onPress={() => setShowArchive(true)}
              style={{flexDirection: 'row', 
              marginTop: getResponsiveHeight(28), 
              marginBottom: getResponsiveHeight(56),
              alignItems: 'center'}}>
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
        : null
      }

      { 
        selectedRepeat === 'custom' && showCustomRepeat &&
          <CustomOptions useModalHelpers={helpers}/>
      }
      {
        showAssign &&
          <NewAssign useModalHelpers={helpers}/>
      }

      {
        showVersionSelection && 
        <>
          <Picker
            name='Switch Version'
            auto={true}
            toggler={handleToggleVersionDropdown}
            items={
              Object.keys(modalVersions).sort((a, b) => {
                let aInt = a.split("/")
                const aDate = new Date(`${aInt[2]}-${aInt[0]}-${aInt[1]}`).getTime()
                let bInt = b.split("/")
                const bDate = new Date(`${bInt[2]}-${bInt[0]}-${bInt[1]}`).getTime()
                return bDate - aDate
              }).flatMap(date => {
                return modalVersions[date]
                  .sort((a, b) => b.createdOn - a.createdOn)
                  .map(version => ({
                    label: `${timeConverter(version.createdOn).date} ${timeConverter(version.createdOn).time}`,
                    value: version,
                  }));
              })
            }
            selected={selectedVersion}
            set={handleVersionSelection}
          />
        </>
      }

      {showRepeatSelection &&
        <Picker 
          name='Repeat'
          auto={true}
          toggler={handleToggleRepeatDropdown}
          items={
            repeatOptions.map(item => ({
              label: item.label,
              value: item.value, //should vals be numbered
            }))
          }
          selected={selectedRepeat}
          set={handleSetRule} 
          //maybe have sep handler for selection/renders 
          //and another for the actual setting (when assign is pressed)
        />
      }
      
      {
        showReassign && <NewReassign useModalHelpers={helpers}/>
      }

      {
        showAssignPopup && <AssignPopup useModalHelpers={helpers}/>
      }
 
      {
        showClearAll && <ClearAll useModalHelpers={helpers}/>
      }
      {
        showFindAndReplace && <FindAndReplace setShowModal={setShowModal} useModalHelpers={helpers} useCanvasHelpers={useCanvasHelpers} />
      }
      {
        showPageSetup && <PageSetup useModalHelpers={helpers} />
      }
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
        showClearTagsPopup && <ClearTags useModalHelpers={helpers}/>
      }
      {
        showRename && <Rename useModalHelpers={helpers}/>
      }
      {
        showArchive && <Archive useModalHelpers={helpers}/>
      }
      {
        showPreviewVersion && <VersionPreview useModalHelpers={helpers}/>
      }
      {
        showLoadVersion && <LoadVersion useModalHelpers={helpers}/>
      }
      {
        showOverwrite && <Overwrite useModalHelpers={helpers}/>
      }
      {
        showTeammateResponse && <TeammateResponse useModalHelpers={helpers}/>
      }
    </>
  )
}

export default Modal