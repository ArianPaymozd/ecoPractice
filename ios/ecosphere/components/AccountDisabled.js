
import { Button, Text, View } from "react-native"
import { useGlobalState } from "../Context"

const AccountDisabled = ({visible, setVisible}) => {
    if (!visible) return
    const {deviceHeight, deviceWidth} = useGlobalState()

    return (
        <View style={{width: deviceWidth, height: deviceHeight * .8, position: "absolute", bottom: 0, left: 0, backgroundColor: '#37393d', zIndex: 2}}>
            <Text>Account Disabled</Text>
            <Text>Reactivate account by following the prompt below</Text>
            <Button title="Return to login" onPress={() => setVisible(false)}/>
            <Button title="Reactivate account" />
        </View>
    )
}

export default AccountDisabled