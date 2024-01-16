import { Text, View } from 'react-native'
import EcoLock from '../assets/icons/EcoLock.svg'
import { useUniversalState } from '../../Context'

const LockedApp = ({app, color}) => {
    const {deviceWidth} = useUniversalState()
    return (
        <View>
            <View
              style={{
                borderColor: color,
                borderWidth: 1,
                borderRadius: 8,
                height: 118,
                width: deviceWidth / 2 - 28,
                padding: 16,
                justifyContent: 'center',
                alignItems: 'center'
              }}
            >
                <View style={{margin: 8}}>
                    <EcoLock stroke={color} />
                </View>
                <Text style={{color: color, margin: 8}}>
                    {app}
                </Text>
            </View>
        </View>
    )
}

export default LockedApp