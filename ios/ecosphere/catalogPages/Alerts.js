import { Text, View } from 'react-native';
import { gridArea } from '../../layoutHelpers';

const Alerts = () => {
  return (
    <View style={{...gridArea(844, 9, [0, 0, 844, 9]), justifyContent: 'center', alignItems: 'center'}}>
      <Text style={{fontFamily: 'Poppins-Italic', fontSize: 27, color: "#f1f1f1"}}>Coming Soon...</Text>
    </View>
  );
};

export default Alerts;
