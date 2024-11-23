import { Image, Text, TouchableOpacity, View } from "react-native"
import { useUniversalState } from "../../../../Context"
import EcoStarFilled from "../../../assets/icons/EcoStarFilled.svg"
import EcoStarEmpty from "../../../assets/icons/EcoStarEmpty.svg"
import EcoBackArrow from "../../../../assets/EcoBackArrow.svg"
import { useGlobalState } from "../../../Context"

const GlobalTemplateList = ({useTemplateHelpers}) => {
  const {
    deviceWidth,
    deviceHeight,
    getResponsiveWidth,
    getResponsiveHeight,
  } = useUniversalState()

  const {
    handleFavoriteTemplate,
    mostUsedTags
  } = useGlobalState()

  const {
    setShowConfirmTemplate,
    favoriteTemplates, setFavoriteTemplates,
    orgTemplates, setOrgTemplates,
    globalTemplates, setGlobalTemplates,
    selectedTemplate, setSelectedTemplate,



    handleSelectCatagory,



    styles,

  } = useTemplateHelpers
  

  return (
    <View
      style={{
        height: "100%",
        width: "100%",
        backgroundColor: '#1E1E1E',
        flexWrap: 'wrap',
        flexDirection: 'row',
        justifyContent: "space-between"
      }}
    >
      {console.log(globalTemplates)}
      {/* <View style={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: getResponsiveHeight(8),
        marginTop: getResponsiveHeight(44),
      }}>
        <Text style={{
          fontSize: getResponsiveHeight(14),
          fontFamily: 'Poppins-Medium',
          color: '#f1f1f1'
        }}>
          [CATEGORY NAME]
        </Text>
        <TouchableOpacity>
          <EcoBackArrow 
            style={{
              transform: [{ rotate: '180deg' }]
            }}
            strokeWidth={1.75}
            width={getResponsiveWidth(7)}
            height={getResponsiveHeight(14)}
          />
        </TouchableOpacity>
      </View> */}
      {Object.keys(globalTemplates).map((tag, index) => {
        return (
          <>
            {globalTemplates[tag].length === 0 ?
              <View/>
            :
              <>
                <TouchableOpacity
                  onPress={() => handleSelectCatagory(tag)}
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    width: "100%",
                    marginBottom: getResponsiveHeight(16),
                  }}
                >
                  <Text
                    style={{
                      color: '#F1F1F1',
                      fontSize: getResponsiveWidth(14),
                      fontFamily: 'Poppins-Medium',
                    }}
                  >
                    {tag}
                  </Text>
                  <EcoBackArrow 
                    style={{
                      transform: [{ rotate: '180deg' }],
                    }}
                  />
                </TouchableOpacity>
                {globalTemplates[tag]
                .slice(0, globalTemplates[tag].length > 2 ? 2 : globalTemplates[tag].length)
                .map((doc, index) => {
                  return (
                    <TouchableOpacity
                      key={index}
                      style={{
                        height: getResponsiveHeight(247),
                        width: getResponsiveWidth(171),
                        marginBottom: getResponsiveHeight(32),
                      }}
                      onPress={() => {
                        setSelectedTemplate(doc)
                        setShowConfirmTemplate(true)
                      }}
                    >
                      {
                        doc.image &&
                        <Image
                          source={{ uri: doc.image }}
                          style={{
                            height: getResponsiveHeight(221),
                            width: getResponsiveWidth(171),
                          }}
                        />
                      }
                      {
                        !doc.image &&
                        <View
                          style={{
                            height: getResponsiveHeight(221),
                            width: getResponsiveWidth(171),
                            backgroundColor: '#F1F1F1',
                          }}
                        />
                      }
                      <Text
                        style={{
                          color: '#EDEDED',
                          fontSize: getResponsiveWidth(12),
                          marginTop: getResponsiveHeight(8),
                          fontFamily: 'Poppins-Medium',
                        }}
                      >
                        {doc.formName}
                      </Text>
                      <TouchableOpacity
                        style={{
                          position: "absolute",
                          top: getResponsiveHeight(10),
                          left: getResponsiveWidth(10),
                        }}
                        onPress={() => handleFavoriteTemplate(doc.formID, doc.favorite)}
                      >
                        {doc.favorite &&
                          <EcoStarFilled height={getResponsiveHeight(23)} width={getResponsiveWidth(24)} />
                        }
                        {!doc.favorite && 
                          <EcoStarEmpty height={getResponsiveHeight(23)} width={getResponsiveWidth(24)} />
                        }
                      </TouchableOpacity>
                    </TouchableOpacity>
                  )
                })}
              </>
            }
          </>
        )
      })}
    </View>
  )
}

export default GlobalTemplateList