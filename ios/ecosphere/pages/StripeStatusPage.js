import Button from 'button'
import React, { useEffect } from 'react'
import { useGlobalState } from '../Context';

const StripeStatusPage = ({status}) => {
    const {setPageState} = useGlobalState()
    return (
        <div className='stripe-status-page'>
            {status ? <h3>Payment Successful</h3> : <h3>Payment Failed</h3>}
            <Button text="Go To App" handler={() => setPageState(3)} />
        </div>
    )
}

export default StripeStatusPage