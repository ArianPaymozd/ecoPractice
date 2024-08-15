import { Text, TouchableOpacity, View } from "react-native"
import { useUniversalState } from "../../../../Context"
import SlideUp from "../../../../universalComponents/SlideUp"
import Picker from '../../../../universalComponents/Picker';

import EcoX from '../../../assets/icons/EcoX.svg';
import EcoArrow from '../../../assets/icons/EcoArrow.svg';
import EcoOrientation from '../../../assets/icons/EcoOrientation.svg';
import { get } from "react-native/Libraries/TurboModule/TurboModuleRegistry";

const PageSetup = ({useModalHelpers}) => {
  const {
    deviceWidth,
    deviceHeight,
    getResponsiveWidth,
    getResponsiveHeight,
  } = useUniversalState()

  const {
    showPageSetup, setShowPageSetup,
    verticalOrientiation, setVerticalOrientation,
    horizontalOrientiation, setHorizontalOrientation,
    showPaperSize, setShowPaperSize,
    showMargins, setShowMargins,
    paperSize, setPaperSize,


    paperSizes,


    styles,
  } = useModalHelpers


  return (
    <SlideUp zIndex={35}>
      <View
        style={{
          paddingHorizontal: showPageSetup ? getResponsiveWidth(16) : 0,
        }}
      >
        <View
          style={{
            flexDirection: 'row', 
            alignItems: 'center',
            marginTop: getResponsiveHeight(24),
        }}>
          <TouchableOpacity 
            onPress={() => setShowPageSetup(false)}
          >
            <EcoX />
          </TouchableOpacity>
          <Text 
            style={{
              fontSize: getResponsiveWidth(16),
              marginLeft: getResponsiveWidth(16),
              ...styles.headerText,
          }}>
            Page Setup
          </Text>
        </View>
        
        <View style={{
          marginTop: getResponsiveHeight(20),
          marginBottom: getResponsiveHeight(24),
          ...styles.line,
          borderBottomWidth: 1
        }}></View>

        <View
          style={{
            flexDirection: 'row', 
            alignItems: 'center',
            justifyContent: 'space-between',
          }}>
            <Text
              style={{
                ...styles.modalText,
                fontSize: getResponsiveWidth(14),
            }}>
              Orientation
            </Text>

            <View
              style={{
                flexDirection: 'row', 
                alignItems: 'center',
            }}>
              <TouchableOpacity
                onPress={() => {setVerticalOrientation(true); 
                  setHorizontalOrientation(false);}}
              >
                {verticalOrientiation ?
                  <View 
                    style={{
                      backgroundColor: '#404040',
                      paddingVertical: getResponsiveHeight(8),
                      paddingHorizontal: getResponsiveWidth(4),
                    }}>
                    <EcoOrientation 
                      style={{ transform: [{ rotate: '90deg' }] }}
                    />
                  </View>
                  :
                  <View 
                    style={{
                      backgroundColor: '#1e1e1e',
                      paddingVertical: getResponsiveHeight(8),
                      paddingHorizontal: getResponsiveWidth(4),
                    }}>
                    <EcoOrientation 
                      style={{ transform: [{ rotate: '90deg' }] }}
                    />
                  </View>
                } 
              </TouchableOpacity>

              <View style={{marginRight: getResponsiveHeight(16)}}></View>

              <TouchableOpacity 
                onPress={() => {setHorizontalOrientation(true); 
                  setVerticalOrientation(false);}}
              >
                {horizontalOrientiation ?
                  <View 
                    style={{
                      backgroundColor: '#404040',
                      paddingVertical: getResponsiveHeight(4),
                      paddingHorizontal: getResponsiveWidth(8),
                    }}>
                    <EcoOrientation />
                  </View>
                  :
                  <View 
                    style={{
                      backgroundColor: '#1e1e1e',
                      paddingVertical: getResponsiveHeight(4),
                      paddingHorizontal: getResponsiveWidth(8),
                    }}>
                    <EcoOrientation />
                  </View>
                }
              </TouchableOpacity>
            </View>
        </View>

        <TouchableOpacity
          onPress={() => {setShowPaperSize(true);}}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginTop: getResponsiveHeight(36),
          }}>
          <View style={{flexDirection: 'column'}}>
            <Text
              style={{
                ...styles.modalText,
                fontSize: getResponsiveHeight(14),
                marginBottom: getResponsiveHeight(8),
            }}>
              Paper Size
            </Text>
            <Text 
              style={{
                ...styles.grayText, 
                fontSize: getResponsiveHeight(12),
            }}>
              [PAPER SIZE]
            </Text>
          </View>

          <EcoArrow 
            width={8}
            height={16}
            style={{ transform: [{ rotate: '180deg' }] }}
          />
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setShowMargins(true)}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginTop: getResponsiveHeight(44),
            marginBottom: getResponsiveHeight(72),
          }}>
          <View style={{flexDirection: 'column'}}>
            <Text
              style={{
                ...styles.modalText,
                fontSize: getResponsiveHeight(14),
                marginBottom: getResponsiveHeight(8),
            }}>
              Margins
            </Text>
            <Text 
              style={{
                ...styles.grayText, 
                fontSize: getResponsiveHeight(12),
            }}>
              [MARGINS]
            </Text>
          </View>

          <EcoArrow 
            width={8}
            height={16}
            style={{ transform: [{ rotate: '180deg' }] }}
          />
        </TouchableOpacity>
      </View>

        {showPaperSize && 
          <View style={{height: deviceHeight, width: deviceWidth}}>
            <Picker
              selected={paperSize}
              set={setPaperSize}
              items={paperSizes}
              toggler={setShowPaperSize}
              name='Paper Size'
            />
          </View>
        }      

        {showMargins &&
          <View style={{height: deviceHeight, width: deviceWidth}}>
            <Picker
              selected={paperSize}
              set={setPaperSize}
              items={paperSizes}
              toggler={setShowMargins}
              name='Margins'
            />
          </View>
        }

    </SlideUp>
  )
}

export default PageSetup