
import { Button, Text, View } from "react-native"
import { useGlobalState } from "../Context"
import AsyncStorage from "@react-native-async-storage/async-storage"
import { useUniversalState } from "../../Context"

const AccountDisabled = ({visible, setVisible, handleLogin, password}) => {
    if (!visible) return
    const REACT_APP_ECOSPHERE_SERVER="https://ecoanalytics.org"
    const {deviceHeight, deviceWidth} = useGlobalState()
    const {userEmail} = useUniversalState()

    const handleReactivate = async () => {
        await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/user/disable`, {
            method: 'POST',
            headers: {
              'Authorization': `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              userEmail: userEmail.toLowerCase(),
              password: password,
              status: false
            }),
          })
          await handleLogin()
          setVisible(false)
    }

    return (
        <View style={{width: deviceWidth, height: deviceHeight * .8, position: "absolute", bottom: 0, left: 0, backgroundColor: '#37393d', zIndex: 2}}>
            <Text>Account Disabled</Text>
            <Text>Reactivate account by following the prompt below</Text>
            <Button title="Return to login" onPress={() => setVisible(false)}/>
            <Button title="Reactivate account" onPress={() => handleReactivate()} />
        </View>
    )
}

export default AccountDisabled