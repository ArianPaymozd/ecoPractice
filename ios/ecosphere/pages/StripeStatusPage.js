
import React, { useEffect } from 'react'
import { useGlobalState } from '../Context';
import { Button } from 'react-native';

const StripeStatusPage = ({status}) => {
    const {setPageState} = useGlobalState()
    return (
        <div className='stripe-status-page'>
            {status ? <h3>Payment Successful</h3> : <h3>Payment Failed</h3>}
            <Button title="Go To App" handler={() => setPageState(3)} />
        </div>
    )
}

export default StripeStatusPage