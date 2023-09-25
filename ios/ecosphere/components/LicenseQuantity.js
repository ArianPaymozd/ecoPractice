import Button from "button"
import { useEffect, useState } from "react"
import { useGlobalState } from "../Context"

const QuantityPage = ({ecosphere}) => {
    const [last4, setLast4] = useState("")
    const [total, setTotal] = useState(0)
    const [error, setError] = useState("")
    const [assigned, setAssigned] = useState([])
    const [newQuantity, setNewQuantity] = useState(0)
    const {orgs, orgCode} = useGlobalState()
    const getLicenseInfo = async () => {
      const licenseData = await fetch(`${process.env.REACT_APP_ECOSPHERE_SERVER}/api/org/getLicenses`, {
        method: 'POST',
        headers: {
          'Authorization': `JWT ${JSON.parse(localStorage.getItem('token'))}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            customerID: JSON.parse(localStorage.getItem('customerID'))
        })
      })
      // const paymentInfo = await fetch(`${process.env.REACT_APP_ECOSPHERE_SERVER}/api/stripe/get-payment-info`, {
      //   method: 'POST',
      //   headers: {
      //     'Content-Type': 'application/json',
      //   },
      //   body: JSON.stringify({
      //       customerID: orgs.filter(org => org.orgCode === orgCode)[0].customerID
      //   })
      // })
  
      const licenseInfo = await licenseData.json()
      // const card = await paymentInfo.json()
      // setLast4(`********${card}`)
      setTotal(licenseInfo.totalLicenses)
      setAssigned(licenseInfo.assignedUsers)
      setNewQuantity(licenseInfo.totalLicenses)
    }


const handlePortal = async () => {
    const linkData = await fetch(`${ecosphere}/api/stripe/create-portal-session`, {
        method: 'POST',
        headers: {
          'Authorization': `JWT ${JSON.parse(localStorage.getItem('token'))}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            customerID: JSON.parse(localStorage.getItem('customerID'))
        })
    })
    const link = await linkData.json()
    window.location = link
  }
  
    const handleSave = async () => {
      if (newQuantity > assigned.length) {
        const updateQuantity = await fetch(`${process.env.REACT_APP_ECOSPHERE_SERVER}/api/stripe/update-quantity`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
              customerID: JSON.parse(localStorage.getItem('customerID')),
              quantity: newQuantity
          })
        })
        if (!updateQuantity.ok) {
          setError("Transaction Failed, Pease Try Again")
        } else {
          const newLicense = await updateQuantity.json()
          setTotal(newLicense.totalLicenses)
          setNewQuantity(newLicense.totalLicenses)
        }
      }
    }

    const renderPrice = () => {
      let price = 0
      if (newQuantity < 2) price = 49.95
      if (newQuantity < 6) price = 59.95
      if (newQuantity > 5) price = 89.95

      return price * newQuantity
    }


    const renderCurPrice = () => {
      let price = 0
      if (total < 2) price = 49.95
      if (total < 6) price = 59.95
      if (total > 5) price = 89.95

      return price * total
    }
  
    useEffect(() => {
      getLicenseInfo()
    }, [])
  
    return (
      <div className="update-quantity" >
        <Button text='-' handler={() => setNewQuantity(newQuantity - 1)}/>
        <p>{newQuantity}</p>
        <Button text="+" handler={() => setNewQuantity(newQuantity + 1)}/>
        <p>Total Cost: ${renderPrice().toFixed(2)}</p>
        <p>Due Today: ${newQuantity > total ? (renderPrice() - renderCurPrice()).toFixed(2) : '0.00'}</p>
        <Button text={`${last4} Manage Payment Method`} handler={() => handlePortal()} />
        <Button text="Save" handler={() => handleSave()} />
        {last4}
      </div>
    )
  }

  export default QuantityPage