import { Image, Text, TouchableOpacity, View } from "react-native"
import EcoStarFilled from "../../../assets/icons/EcoStarFilled.svg"
import EcoStarEmpty from "../../../assets/icons/EcoStarEmpty.svg"
import { useUniversalState } from "../../../../Context"
import { useGlobalState } from "../../../Context"
import SvgButton from "../../../../ecoUI/SvgButton"

const FavoriteTemplateList = ({useTemplateHelpers}) => {
  const {
    deviceWidth,
    deviceHeight,
    getResponsiveWidth,
    getResponsiveHeight,
  } = useUniversalState()
  const {
    handleFavoriteTemplate,
  } = useGlobalState()

  const {
    setShowConfirmTemplate,
    favoriteTemplates, setFavoriteTemplates,
    orgTemplates, setOrgTemplates,
    globalTemplates, setGlobalTemplates,
    selectedTemplate, setSelectedTemplate,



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
      {favoriteTemplates.map((doc, index) => {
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
            <SvgButton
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
            </SvgButton>
          </TouchableOpacity>
        )
      })}
    </View>
  )
}

export default FavoriteTemplateList