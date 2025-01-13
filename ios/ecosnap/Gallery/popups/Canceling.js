import {
  View,
  Text,
  TouchableOpacity,
} from 'react-native';

import { gridArea } from '../../../layoutHelpers';
import { useUniversalState } from '../../../Context';
import EcoButton from '../../../ecoUI/EcoButton';

const Canceling = ({useGalleryHelpers}) => {

  const {
    deviceWidth,
    getResponsiveWidth,
    getResponsiveHeight
  } = useUniversalState();

  const {
    setCanceling,




    handleCancelEdit,
  } = useGalleryHelpers


  return (
    <View style={{ ...gridArea(844, 9, [0, 0, 844, 9]), backgroundColor: 'rgba(0,0,0,0.83)' }}>
      <View style={{ ...gridArea(844, 9, [0, 0, 844, 9]), paddingHorizontal: getResponsiveWidth(16), justifyContent: 'center', }}>
        <View
          style={{
            zIndex: 100,
            borderRadius: 7,
            backgroundColor: '#1e1e1e',
            paddingHorizontal: getResponsiveWidth(16),
            paddingVertical: getResponsiveHeight(24),
            justifyContent: 'center',
          }}
        >
          <Text style={{ fontSize: getResponsiveHeight(16), fontFamily: 'Poppins-SemiBold', color: '#f1f1f1' }}>Stop Editing</Text>
          <Text style={{ fontSize: getResponsiveHeight(13), fontFamily: 'Poppins-Regular', color: '#ededed', marginTop: getResponsiveHeight(16) }}>
            You have unsaved progress. Leaving edit mode will result in the loss of your progress and return you to
            the gallery.
          </Text>
          <View
            style={{
              justifyContent: 'space-between',
              alignItems: 'center',
              marginTop: getResponsiveHeight(52),
              flexDirection: 'row',
            }}
          >
            <EcoButton 
              subtext={'Cancel'}
              color={'#3F3F3F'}
              onPress={() => {
                setCanceling(false);
              }}
            />
            <EcoButton
              subtext='Leave'
              onPress={() => {
                handleCancelEdit();
              }}
              color= {'#cf6679'}
            />
          </View>
        </View>
      </View>
    </View>
  )
};


export default Canceling;
