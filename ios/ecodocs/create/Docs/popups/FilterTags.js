import React from "react"
import EcoDownArow from "../../../assets/EcoDownArow.js"
import SlideUp from "../../../../universalComponents/SlideUp"
import { Text, View } from "react-native"
import { useUniversalState } from "../../../../Context"

const FilterTags = ({useDocsHelpers}) => {
  const {
    getResponsiveHeight,
    getResponsiveWidth,
  } = useUniversalState()

  return (
    <SlideUp padding={true}>
      <View
        style={{
          width: "100%",
          marginTop: getResponsiveHeight(25),
          flexDirection: 'row',
          alignItems: 'center',
        }}
      >
        <Text
          style={{
            color: '#F1F1F1',
            fontSize: getResponsiveHeight(17),
            fontFamily: 'Poppins-SemiBold',
          }}
        >
          Filter Tags
        </Text>
        <EcoDownArow
          width={getResponsiveWidth(13)}
          height={getResponsiveHeight(6)}
          style={{
            marginLeft: getResponsiveWidth(248),
          }}
        />
      </View>
    </SlideUp>
  )
}

export default FilterTags