import { Button, Text, TextInput, View } from "react-native";
import { useGlobalState } from "../Context";
import { useState } from "react";
import { gridArea } from "../helpers/layoutHelpers";

const TransferRequest = ({visible, setVisible}) => {
    const {deviceHeight, deviceWidth} = useGlobalState()
    if (!visible) return
    const [transfering, setTransfering] = useState(false)

    const modalStyle = {
        display: 'flex',
        flexDirection: 'column',
        position: 'absolute',
        backgroundColor: '#37393d',
        borderRadius: 6,
        boxShadow: '0px 7px 15px rgba(0, 0, 0, 0.3)',
        zIndex: 2
      };
    return (
        <>
          {!transfering 
            ? <View style={{...modalStyle, ...gridArea(40, 9, [12, 1, 28, 8]),}}>
                <Text>Urgent: Pending Transfer Request</Text>
                <Text>VARREN ANACLETO is requesting ownership of ecoAnalytics. You currently have 1 week to respond. Failing to do so will result in ownership being transferred to VARREN ANACLETO. Please select your response below. </Text>
                <Button title="Accept Request" onPress={() => setTransfering(true)} />
                <Button title="Deny Request" onPress={async () => setVisible(false)} />
              </View>
            : <View style={{...gridArea(40, 9, [15, 1, 25, 8]), backgroundColor: '#37393d', zIndex: 2}}>
              <Text>ARE YOU SURE?</Text>
              <Text>Are you sure you want to transfer ownership of ecoAnalytics?</Text>
              <Button title="Return" onPress={() => setTransfering(false)}/>
              <Button title="Deny Request" onPress={() => setVisible(false)}/>
            </View>}
        </>
    )
}

export default TransferRequest