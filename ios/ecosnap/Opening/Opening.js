import { useGlobalState } from '../Context';
import { gridArea } from '../../layoutHelpers';
import { View, StyleSheet, Text, TouchableOpacity } from 'react-native';
import EAAnimation from '../../ecosphere/animations/EAAnimation';
import { LinearGradient } from 'expo-linear-gradient';

import EcoLeave from '../assets/icons/EcoLeave.svg';
import EcoAMUpload from '../assets/icons/EcoAMUpload.svg';
import EcoCamUpload from '../assets/icons/EcoCamUpload.svg';
import useOpeningHelpers from './useHelpersTemplate';

const Opening = () => {
  const {
    setLeaving,
    setShowMainNav,
  } = useGlobalState();

  const helpers = useOpeningHelpers();
  const {
    setPage,
  } = helpers



  return (
    <View style={{ ...gridArea(844, 9, [0, 0, 844, 9]), backgroundColor: '#222222', zIndex: 4 }}>
      <View style={{ ...gridArea(844, 9, [68, 1, 110, 8]) }}>
        <TouchableOpacity
          onPress={() => {
            setLeaving(true);
          }}
        >
          <EcoLeave />
        </TouchableOpacity>
      </View>
      <View style={{ ...gridArea(844, 9, [228, 3, 338, 8]) }}>
        <EAAnimation width='206' height='111' />
      </View>
      <View
        style={{
          ...gridArea(844, 9, [560, 1, 649, 8]),
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingHorizontal: 24,
        }}
      >
        <TouchableOpacity
          onPress={() => {
            setPage('auto');
          }}
          style={{ alignItems: 'center' }}
        >
          <View style={{ ...styles.grayCircle, alignItems: 'center', justifyContent: 'center' }}>
            <EcoAMUpload />
          </View>
          <Text style={{ ...styles.buttonText }}>Auto Upload</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => {
            setPage('manual');
          }}
          style={{ alignItems: 'center' }}
        >
          <View style={{ ...styles.grayCircle, alignItems: 'center', justifyContent: 'center' }}>
            <EcoAMUpload />
          </View>
          <Text style={{ ...styles.buttonText }}>Manual Upload</Text>
        </TouchableOpacity>
      </View>
      <View style={{ ...gridArea(844, 9, [653, 3, 844, 6]) }}>
        <TouchableOpacity
          onPress={() => {
            setPage('camera');
            setShowMainNav(false);
          }}
          style={{ alignItems: 'center' }}
        >
          <LinearGradient
            colors={['#3886c7', '#88b934']}
            start={[0.25, 0]}
            end={[1, 0]}
            style={{ ...styles.cameraButton, alignItems: 'center', justifyContent: 'center' }}
          >
            <View>
              <EcoCamUpload />
            </View>
          </LinearGradient>
          <Text style={{ ...styles.buttonText }}>Camera</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  grayCircle: {
    width: 60,
    height: 60,
    borderRadius: 99999,
    borderColor: '#cccccc',
    borderWidth: 1.75,
    marginBottom: 8,
  },

  buttonText: {
    fontSize: 14,
    fontFamily: 'Poppins-Medium',
    color: '#cccccc',
  },

  cameraButton: {
    width: 86,
    height: 86,
    marginBottom: 8,
    borderRadius: 99999,
  },
});

export default Opening;
