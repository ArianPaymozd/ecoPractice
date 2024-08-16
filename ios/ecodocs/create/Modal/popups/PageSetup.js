import React from 'react';
import { 
  Text, 
  TouchableOpacity, 
  View, 
  TextInput, 
  Keyboard, 
  KeyboardAvoidingView, 
  Platform,
} from "react-native"
import { useUniversalState } from "../../../../Context"
import SlideUp from "../../../../universalComponents/SlideUp"
import Picker from '../../../../universalComponents/Picker';

import EcoX from '../../../assets/icons/EcoX.svg';
import EcoArrow from '../../../assets/icons/EcoArrow.svg';
import EcoDefaultMargin from '../../../assets/icons/EcoDefaultMargin.svg';
import EcoNarrow from '../../../assets/icons/EcoNarrow.svg';
import EcoWide from '../../../assets/icons/EcoWide.svg';
import EcoCustom from '../../../assets/icons/EcoCustom.svg';
import EcoOrientation from '../../../assets/icons/EcoOrientation.svg';
import EcoBackArrow from '../../../../assets/EcoBackArrow.svg';
import { get } from "react-native/Libraries/TurboModule/TurboModuleRegistry";
import { Orientation } from "expo-print";

const PageSetup = ({useModalHelpers}) => {
  const {
    deviceWidth,
    deviceHeight,
    getResponsiveWidth,
    getResponsiveHeight,
  } = useUniversalState()

  const {
    showPageSetup, setShowPageSetup,
    showPaperSize, setShowPaperSize,
    showMargins, setShowMargins,
    paperSize, setPaperSize,
    margins, setMargins,
    verticalOrientation, setVerticalOrientation,
    hiddenTextInputRef,
    showCustomMargins, setShowCustomMargins,
    topCustomMargin, setTopCustomMargin,
    bottomCustomMargin, setBottomCustomMargin,
    leftCustomMargin, setLeftCustomMargin,
    rightCustomMargin, setRightCustomMargin,



    paperSizes,
    marginOptions,
    customMargins,



    updateCustomMargins,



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
                onPress={() => setVerticalOrientation(true)}
              >
                {verticalOrientation ?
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
                onPress={() => setVerticalOrientation(false)}
              >
                {!verticalOrientation ?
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
                fontSize: getResponsiveHeight(13),
            }}>
              {paperSize}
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
                fontSize: getResponsiveHeight(13),
            }}>
              {margins}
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
              auto={true}
            />
          </View>
        }      

        {showMargins &&
          <View style={{height: deviceHeight, width: deviceWidth}}>
            <SlideUp zIndex={35}>
              <View 
                style={{
                  paddingHorizontal: getResponsiveWidth(16),
                }}>
                  <View style={{
                    flexDirection: 'row', 
                    alignItems: "center",
                    marginTop: getResponsiveHeight(20),
                  }}>
                    <TouchableOpacity onPress={() => setShowMargins(false)}>
                      <EcoBackArrow />
                    </TouchableOpacity>
                    <Text style={{
                      fontSize: getResponsiveHeight(16), 
                      ...styles.headerText,
                      marginLeft: getResponsiveWidth(20),}}>
                        Margins
                    </Text>
                  </View>

                  <View style={{
                    borderBottomColor: 'rgba(204,204,204,0.6)', 
                    borderBottomWidth: getResponsiveWidth(1),
                    marginTop: getResponsiveHeight(16)}}>
                  </View>
                  
                  <TouchableOpacity 
                    onPress={() => setMargins('Default')}
                    style={{flexDirection: 'row', marginTop: getResponsiveHeight(20)}}>
                    {margins==='Default' ?  (
                      <View style={{padding: getResponsiveHeight(3.5)}}>
                        <View style={{borderWidth: 3.5, borderColor: '#007aff'}}>
                          <EcoDefaultMargin />
                        </View>
                      </View>
                    ) : ( 
                      <View style={{padding: getResponsiveHeight(3.5)}}>
                        <View style={{borderWidth: 3.5, borderColor: '#1e1e1e'}}>
                          <EcoDefaultMargin />
                        </View>
                      </View>
                    )}
                    <View style={{
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      paddingVertical: getResponsiveHeight(5),
                      marginLeft: getResponsiveWidth(12),
                      width: getResponsiveWidth(116),
                    }}>
                      <Text style={{
                        ...styles.modalText,
                        fontSize: getResponsiveHeight(14),
                        marginBottom: getResponsiveHeight(12),
                      }}>
                        Default
                      </Text>
                      <View>
                        <Text style={{
                          ...styles.description,
                          fontSize: getResponsiveHeight(13),
                          marginBottom: getResponsiveHeight(4),
                        }}>
                          Top: 1"
                        </Text>
                        <Text style={{
                          ...styles.description,
                          fontSize: getResponsiveHeight(13),
                        }}>
                          Left: 1"
                        </Text>
                      </View>
                    </View>

                    <View style={{
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      paddingVertical: getResponsiveHeight(5),
                    }}>
                      <Text style={{
                        ...styles.modalText,
                        fontSize: getResponsiveHeight(14),
                        marginBottom: getResponsiveHeight(12),
                        color: '#1e1e1e',
                      }}>
                        Default
                      </Text>
                      <View>
                        <Text style={{
                          ...styles.description,
                          fontSize: getResponsiveHeight(13),
                          marginBottom: getResponsiveHeight(4),
                        }}>
                          Bottom: 1"
                        </Text>
                        <Text style={{
                          ...styles.description,
                          fontSize: getResponsiveHeight(13),
                        }}>
                          Right: 1"
                        </Text>
                      </View>
                    </View>
                  </TouchableOpacity>

                  <TouchableOpacity 
                    onPress={() => setMargins('Narrow')}
                    style={{flexDirection: 'row', marginTop: getResponsiveHeight(44)}}>
                    {margins==='Narrow' ?  (
                      <View style={{padding: getResponsiveHeight(3.5)}}>
                        <View style={{borderWidth: 3.5, borderColor: '#007aff'}}>
                          <EcoNarrow />
                        </View>
                      </View>
                    ) : ( 
                      <View style={{padding: getResponsiveHeight(3.5)}}>
                        <View style={{borderWidth: 3.5, borderColor: '#1e1e1e'}}>
                          <EcoNarrow />
                        </View>
                      </View>
                    )}
                    <View style={{
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      paddingVertical: getResponsiveHeight(5),
                      marginLeft: getResponsiveWidth(12),
                      width: getResponsiveWidth(116),
                    }}>
                      <Text style={{
                        ...styles.modalText,
                        fontSize: getResponsiveHeight(14),
                        marginBottom: getResponsiveHeight(12),
                      }}>
                        Narrow
                      </Text>
                      <View>
                        <Text style={{
                          ...styles.description,
                          fontSize: getResponsiveHeight(13),
                          marginBottom: getResponsiveHeight(4),
                        }}>
                          Top: 0.5"
                        </Text>
                        <Text style={{
                          ...styles.description,
                          fontSize: getResponsiveHeight(13),
                        }}>
                          Left: 0.5"
                        </Text>
                      </View>
                    </View>

                    <View style={{
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      paddingVertical: getResponsiveHeight(5),
                    }}>
                      <Text style={{
                        ...styles.modalText,
                        fontSize: getResponsiveHeight(14),
                        marginBottom: getResponsiveHeight(12),
                        color: '#1e1e1e',
                      }}>
                        Narrow
                      </Text>
                      <View>
                        <Text style={{
                          ...styles.description,
                          fontSize: getResponsiveHeight(13),
                          marginBottom: getResponsiveHeight(4),
                        }}>
                          Bottom: 0.5"
                        </Text>
                        <Text style={{
                          ...styles.description,
                          fontSize: getResponsiveHeight(13),
                        }}>
                          Right: 0.5"
                        </Text>
                      </View>
                    </View>
                  </TouchableOpacity>

                  <TouchableOpacity 
                    onPress={() => setMargins('Wide')}
                    style={{flexDirection: 'row', marginTop: getResponsiveHeight(44)}}>
                    {margins==='Wide' ?  (
                      <View style={{padding: getResponsiveHeight(3.5)}}>
                        <View style={{borderWidth: 3.5, borderColor: '#007aff'}}>
                          <EcoWide />
                        </View>
                      </View>
                    ) : ( 
                      <View style={{padding: getResponsiveHeight(3.5)}}>
                        <View style={{borderWidth: 3.5, borderColor: '#1e1e1e'}}>
                          <EcoWide />
                        </View>
                      </View>
                    )}
                    <View style={{
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      paddingVertical: getResponsiveHeight(5),
                      marginLeft: getResponsiveWidth(12),
                      width: getResponsiveWidth(116),
                    }}>
                      <Text style={{
                        ...styles.modalText,
                        fontSize: getResponsiveHeight(14),
                        marginBottom: getResponsiveHeight(12),
                      }}>
                        Wide
                      </Text>
                      <View>
                        <Text style={{
                          ...styles.description,
                          fontSize: getResponsiveHeight(13),
                          marginBottom: getResponsiveHeight(4),
                        }}>
                          Top: 1"
                        </Text>
                        <Text style={{
                          ...styles.description,
                          fontSize: getResponsiveHeight(13),
                        }}>
                          Left: 2"
                        </Text>
                      </View>
                    </View>

                    <View style={{
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      paddingVertical: getResponsiveHeight(5),
                    }}>
                      <Text style={{
                        ...styles.modalText,
                        fontSize: getResponsiveHeight(14),
                        marginBottom: getResponsiveHeight(12),
                        color: '#1e1e1e',
                      }}>
                        Narrow
                      </Text>
                      <View>
                        <Text style={{
                          ...styles.description,
                          fontSize: getResponsiveHeight(13),
                          marginBottom: getResponsiveHeight(4),
                        }}>
                          Bottom: 1"
                        </Text>
                        <Text style={{
                          ...styles.description,
                          fontSize: getResponsiveHeight(13),
                        }}>
                          Right: 2"
                        </Text>
                      </View>
                    </View>
                  </TouchableOpacity>


                  <TouchableOpacity 
                    onPress={() => {
                      setMargins('Custom'); 
                      hiddenTextInputRef.current.focus(); 
                      setShowCustomMargins(true);
                    }}
                    style={{
                      flexDirection: 'row', 
                      marginTop: getResponsiveHeight(44), 
                      marginBottom: getResponsiveHeight(52)}}>
                    {margins==='Custom' ?  (
                      <View style={{padding: getResponsiveHeight(3.5)}}>
                        <View style={{borderWidth: 3.5, borderColor: '#007aff'}}>
                          <EcoCustom />
                        </View>
                      </View>
                    ) : ( 
                      <View style={{padding: getResponsiveHeight(3.5)}}>
                        <View style={{borderWidth: 3.5, borderColor: '#1e1e1e'}}>
                          <EcoCustom />
                        </View>
                      </View>
                    )}
                    <View style={{
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      paddingVertical: getResponsiveHeight(5),
                      marginLeft: getResponsiveWidth(12),
                      width: getResponsiveWidth(116),
                    }}>
                      <Text style={{
                        ...styles.modalText,
                        fontSize: getResponsiveHeight(14),
                        marginBottom: getResponsiveHeight(12),
                      }}>
                        Custom
                      </Text>
                      <View>
                        <Text style={{
                          ...styles.description,
                          fontSize: getResponsiveHeight(13),
                          marginBottom: getResponsiveHeight(4),
                          color: !topCustomMargin ? 'rgba(204,204,204,0.9)' : '#f1f1f1',
                        }}>
                          Top
                          {topCustomMargin ? `: ${customMargins[0].value}"` : ''}
                        </Text>
                        <Text style={{
                          ...styles.description,
                          fontSize: getResponsiveHeight(13),
                          color: !leftCustomMargin ? 'rgba(204,204,204,0.9)' : '#f1f1f1',
                        }}>
                          Left
                          {leftCustomMargin ? `: ${customMargins[2].value}"` : ''}
                        </Text>
                      </View>
                    </View>

                    <View style={{
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      paddingVertical: getResponsiveHeight(5),
                    }}>
                      <Text style={{
                        ...styles.modalText,
                        fontSize: getResponsiveHeight(14),
                        marginBottom: getResponsiveHeight(12),
                        color: '#1e1e1e',
                      }}>
                        Custom
                      </Text>
                      <View>
                        <Text style={{
                          ...styles.description,
                          fontSize: getResponsiveHeight(13),
                          marginBottom: getResponsiveHeight(4),
                          color: !bottomCustomMargin ? 'rgba(204,204,204,0.9)' : '#f1f1f1',
                        }}>
                          Bottom
                          {bottomCustomMargin ? `: ${customMargins[1].value}"` : ''}
                        </Text>
                        <Text style={{
                          ...styles.description,
                          fontSize: getResponsiveHeight(13),
                          color: !rightCustomMargin ? 'rgba(204,204,204,0.9)' : '#f1f1f1',
                        }}>
                          Right
                          {rightCustomMargin ? `: ${customMargins[2].value}"` : ''}
                        </Text>
                      </View>
                    </View>
                    <TextInput
                      ref={hiddenTextInputRef}
                      style={{ height: 0, width: 0, position: 'absolute', top: -1000 }}
                    />
                  </TouchableOpacity>

              </View>
            </SlideUp>
          </View>
        }

        {margins==='Custom' && showCustomMargins &&
          <KeyboardAvoidingView
            style={{
              height: deviceHeight,
              width: deviceWidth,
              backgroundColor: '#1e1e1e',
              zIndex: 30,
            }}
          >
            <View style={{
              flexDirection: 'row',
              alignItems: 'center',
              marginTop: getResponsiveHeight(64),
              justifyContent: 'space-between',
              paddingHorizontal: getResponsiveWidth(16),
            }}>
              <TouchableOpacity
                onPress={() => {
                  Keyboard.dismiss();
                  setShowCustomMargins(false);
                }}
              >
                <EcoBackArrow />
              </TouchableOpacity>

              <TouchableOpacity 
                onPress={() => {
                  updateCustomMargins();
                  setShowCustomMargins(false);
                }}>
                <Text style={{
                  ...styles.headerText, 
                  fontSize: getResponsiveHeight(15),
                  color: '#93ddff'
                }}>
                  Apply
                </Text>
              </TouchableOpacity>
            </View>

            <View style={{
              alignItems: 'center',
            }}>
              <View style={{
                backgroundColor: '#f1f1f1',
                width: getResponsiveWidth(190),
                height: getResponsiveHeight(244),
                marginTop: getResponsiveHeight(28),
              }}></View>
            </View>
            
            <View style={{
              position: 'absolute',
              bottom: 100,
              width: deviceWidth,
            }}>
              <View 
                zIndex={35} 
                style={{
                  backgroundColor: '#2a2a2a',
                  borderTopLeftRadius: 6, 
                  borderTopRightRadius: 6,
                  paddingHorizontal: getResponsiveWidth(16),
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                }}>
                <View 
                  style={{
                    flexDirection: 'column'
                  }}>
                    <View style={{
                      flexDirection: 'row',
                      marginTop: getResponsiveHeight(16),
                    }}>
                      <Text style={{
                        ...styles.description,
                        fontSize: getResponsiveHeight(14),
                        marginRight: getResponsiveWidth(12),
                      }}>
                        Top:
                      </Text>
                      <TextInput 
                        placeholder={customMargins[0].value}
                        placeholderTextColor= '#cccccc'
                        value = {topCustomMargin}
                        onChangeText={setTopCustomMargin}
                        style={{
                          borderBottomColor: '#cccccc',
                          borderBottomWidth: 1,
                          paddingBottom: getResponsiveHeight(4),
                          fontFamily: 'Poppins-Medium',
                          fontSize: getResponsiveHeight(14),
                          color: '#f1f1f1',
                          width: getResponsiveWidth(100),
                          textAlign: 'center',
                        }}
                      />
                    </View>

                    <View style={{
                      flexDirection: 'row',
                      marginTop: getResponsiveHeight(28),
                      marginBottom: getResponsiveHeight(20),
                    }}>
                      <Text style={{
                        ...styles.description,
                        fontSize: getResponsiveHeight(14),
                        marginRight: getResponsiveWidth(12),
                      }}>
                        Left:
                      </Text>
                      <TextInput 
                        placeholder={customMargins[2].value}
                        placeholderTextColor= '#cccccc'
                        value = {leftCustomMargin}
                        onChangeText={setLeftCustomMargin}
                        style={{
                          borderBottomColor: '#cccccc',
                          borderBottomWidth: 1,
                          paddingBottom: getResponsiveHeight(4),
                          fontFamily: 'Poppins-Medium',
                          fontSize: getResponsiveHeight(14),
                          color: '#f1f1f1',
                          width: getResponsiveWidth(100),
                          textAlign: 'center',
                        }}
                      />
                    </View>
                </View>

                <View 
                  style={{
                    flexDirection: 'column'
                  }}>
                    <View style={{
                      flexDirection: 'row',
                      marginTop: getResponsiveHeight(16),
                    }}>
                      <Text style={{
                        ...styles.description,
                        fontSize: getResponsiveHeight(14),
                        marginRight: getResponsiveWidth(12),
                      }}>
                        Bottom:
                      </Text>
                      <TextInput 
                        placeholder={customMargins[1].value}
                        placeholderTextColor= '#cccccc'
                        value = {bottomCustomMargin}
                        onChangeText={setBottomCustomMargin}
                        style={{
                          borderBottomColor: '#cccccc',
                          borderBottomWidth: 1,
                          paddingBottom: getResponsiveHeight(4),
                          fontFamily: 'Poppins-Medium',
                          fontSize: getResponsiveHeight(14),
                          color: '#f1f1f1',
                          width: getResponsiveWidth(100),
                          textAlign: 'center',
                        }}
                      />
                    </View>

                    <View style={{
                      flexDirection: 'row',
                      marginTop: getResponsiveHeight(28),
                      justifyContent: 'flex-end'
                    }}>
                      <Text style={{
                        ...styles.description,
                        fontSize: getResponsiveHeight(14),
                        marginRight: getResponsiveWidth(12),
                      }}>
                        Right:
                      </Text>
                      <TextInput 
                        placeholder={customMargins[3].value}
                        placeholderTextColor= '#cccccc'
                        value = {rightCustomMargin}
                        onChangeText={setRightCustomMargin}
                        style={{
                          borderBottomColor: '#cccccc',
                          borderBottomWidth: 1,
                          paddingBottom: getResponsiveHeight(4),
                          fontFamily: 'Poppins-Medium',
                          fontSize: getResponsiveHeight(14),
                          color: '#f1f1f1',
                          width: getResponsiveWidth(100),
                          textAlign: 'center',
                        }}
                      />
                    </View>
                </View>
                
              </View>
            </View>

          </KeyboardAvoidingView>
        }

    </SlideUp>
  )
}

export default PageSetup