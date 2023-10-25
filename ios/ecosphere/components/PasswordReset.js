import { Button, Text, TextInput, View } from "react-native";
import { useGlobalState } from "../Context";
import { useState } from "react";
import { gridArea } from "../helpers/layoutHelpers";

const PasswordReset = ({visible, setVisible}) => {
    const {deviceHeight, deviceWidth} = useGlobalState()
    if (!visible) return
    const [sent, setSent] = useState(false)
    const [email, setEmail] = useState("")
    const REACT_APP_ECOSPHERE_SERVER="https://ecoanalytics.org"

    const modalStyle = {
        display: 'flex',
        flexDirection: 'column',
        position: 'absolute',
        bottom: 0,
        right: 0,
        height: deviceHeight / 4,
        width: deviceWidth,
        backgroundColor: '#37393d',
        borderRadius: 6,
        padding: 10,
        boxShadow: '0px 7px 15px rgba(0, 0, 0, 0.3)',
        zIndex: 2
      };

    const handleSendEmail = async () => {
      const sentData = await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/user/reset-link`, {
        method: "POST",
        headers: {
          "content-type": "application/json"
        },
        body: JSON.stringify({
          userEmail: email
        })
      })
      if (sentData.ok) {
        setSent(true)
      }
    }
    return (
        <>
          {!sent 
            ? <View style={modalStyle}>
                <Text>Forgot password?</Text>
                <Text>Please enter the email associated with your account below to begine the recovery process</Text>
                <TextInput placeholder="Enter Email" style={{borderWidth: 1}} value={email} onChangeText={setEmail} />
                <Button title="Cancel" onPress={() => setVisible(false)} />
                <Button title="Send" onPress={() => handleSendEmail()} />
              </View>
            : <View style={{...gridArea(40, 9, [15, 1, 25, 8]), backgroundColor: '#37393d', zIndex: 2}}>
              <Text>Reset Link Sent</Text>
              <Text>We've sent an email to {email} with instructions on how to reset your password</Text>
              <Button title="Return" onPress={() => setVisible(false)}/>
            </View>}
        </>
    )
}

export default PasswordReset