import { useGlobalState } from "./Context"
import { gridArea } from "./layoutHelpers"
import { Button, Image, View, StyleSheet, Text, TouchableOpacity } from "react-native"
import EAAnimation from '../ecosphere/animations/EAAnimation';

const Opening = (props) => {

  return (
    <View style={{...gridArea(844, 9, [0, 0, 844, 9]), backgroundColor: 'black', zIndex: 999999999999999}}>
      <View style={{...gridArea(844, 9, [70, 1, 228, 2]), borderWidth: 1, borderColor: 'white'}}>
        <Button onPress={() => {setLeaving(true)}} title="leave" />
      </View>
      <View style={{...gridArea(844, 9, [228, 3, 560, 8]), borderWidth: 1, borderColor: 'white'}}>
        <EAAnimation 
          width="206"
          height="111"

        />
      </View>
      <View style={{...gridArea(844, 9, [560, 1, 653, 8]), flexDirection: 'row', alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: 'white'}}>
        <Button onPress={() => {setLeaving(true)}} title="auto" />
        <Button onPress={() => {setLeaving(true)}} title="manual" />
      </View>
      <View style={{...gridArea(844, 9, [653, 3, 844, 6]), borderWidth: 1, borderColor: 'white'}}>
        <Button onPress={() => {setLeaving(true)}} title="camera" />
      </View>
    </View> 
  )
};

export default Opening;