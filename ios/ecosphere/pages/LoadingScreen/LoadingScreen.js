import { gridArea } from '../../../layoutHelpers';

import { View } from 'react-native';

import EAAnimation from '../../animations/EAAnimation';
import useLoadingScreenHelpers from './useLoadingScreenHelpers';

const LoadingScreen = () => {
  useLoadingScreenHelpers();


  return (
    <View style={{ flex: 1 }}>
      <View style={{ ...gridArea(844, 9, [300, 2, 544, 8]) }}>
        <EAAnimation />
      </View>
    </View>
  );
};

export default LoadingScreen;
