import Button from "button";
import React, { useState, useEffect } from "react";

// import { loadStripe } from "@stripe/stripe-js";
// import { Elements } from "@stripe/react-stripe-js";

// import CheckoutForm from "./CheckoutForm";
import "./Stripe.css";

// Make sure to call loadStripe outside of a component’s render to avoid
// recreating the Stripe object on every render.
// This is a public sample test API key.
// Don’t submit any personally identifiable information in requests made with this key.
// Sign in to see your own test API key embedded in code samples.
// const stripePromise = loadStripe("pk_test_51MMFdXFce1N0AM8KRrt0Ziful3VqIniX3AUHMNUru6AxRL3ySEsaFKjnBWmpU951t5IieleUw2l8czCBn9ZHxycV00ts3RFFr4");



const ProductDisplay = ({handleCheckout}) => (
  <section>
    <div className="product">
      {/* <Logo /> */}
      <div className="description">
        <h3>Starter plan</h3>
        <h5>$20.00 / month</h5>
      </div>
    </div>
    <div className="form">
      {/* Add a hidden field with the lookup_key of your Price */}
      <input type="hidden" name="lookup_key" value="{{price_1MMJ0uFce1N0AM8Kmwh8QBS3}}" />
      <button id="checkout-and-portal-button" onClick={() => {handleCheckout()}}>
        Checkout
      </button>
    </div>
  </section>
);

const SuccessDisplay = ({ setDistribute, setQuantity, handlePortal }) => {
  return (
    <section>
      <div className="form" action="/create-portal-session" method="POST">
        <button id="checkout-and-portal-button" onClick={() => {handlePortal()}}>
          Manage your billing information
        </button>
        <button id="checkout-and-portal-button" onClick={() => {setQuantity(true)}}>
          Subscription Quantity
        </button>
        <button id="checkout-and-portal-button" onClick={() => {setDistribute(true)}}>
          Distribute Licenses
        </button>
      </div>
    </section>
  );
};

const QuantityPage = ({ecosphere}) => {
  const [last4, setLast4] = useState("")
  const [total, setTotal] = useState(0)
  const [error, setError] = useState("")
  const [assigned, setAssigned] = useState([])
  const [newQuantity, setNewQuantity] = useState(0)
  const getLicenseInfo = async () => {
    const licenseData = await fetch(`${ecosphere}/api/org/getLicenses`, {
      method: 'POST',
      headers: {
        'Authorization': `JWT ${JSON.parse(localStorage.getItem('token'))}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
          customerID: JSON.parse(localStorage.getItem('customerID'))
      })
    })
    const paymentInfo = await fetch(`${ecosphere}/api/stripe/get-payment-info`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
          customerID: JSON.parse(localStorage.getItem('customerID'))
      })
    })

    const licenseInfo = await licenseData.json()
    const card = await paymentInfo.json()
    setLast4(`********${card}`)
    setTotal(licenseInfo.totalLicenses)
    setAssigned(licenseInfo.assignedUsers)
    setNewQuantity(licenseInfo.totalLicenses)
  }

  const handleSave = async () => {
    if (newQuantity > assigned.length) {
      const updateQuantity = await fetch(`${ecosphere}/api/stripe/update-quantity`, {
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

  useEffect(() => {
    getLicenseInfo()
  }, [])

  return (
    <div className="update-quantity" >
      <Button text='-' handler={() => setNewQuantity(newQuantity - 1)}/>
      <p>{newQuantity}</p>
      <Button text="+" handler={() => setNewQuantity(newQuantity + 1)}/>
      <p>Total Cost: ${newQuantity * 5}.00</p>
      <p>Due Today: ${newQuantity > total ? (newQuantity - total) * 5 : 0}.00</p>
      <Button text={`${last4} Manage Payment Method`} handler={() => handlePortal()} />
      <Button text="Save" handler={() => handleSave()} />
    </div>
  )
}

const DistributeLicenses = ({ecosphere}) => {
  const [error, setError] = useState("")
  const [total, setTotal] = useState(0)
  const [available, setAvailable] = useState(0)
  const [users, setUsers] = useState([])
  const [assignedUsers, setAssignedUsers] = useState([])
  const getLicenseInfo = async () => {
    const licenseData = await fetch(`${ecosphere}/api/org/getLicenses`, {
      method: 'POST',
      headers: {
        'Authorization': `JWT ${JSON.parse(localStorage.getItem('token'))}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
          customerID: JSON.parse(localStorage.getItem('customerID'))
      })
    })
    const licenseInfo = await licenseData.json()
    setTotal(licenseInfo.totalLicenses)
    setAvailable(licenseInfo.availableLicenses)
    setUsers(licenseInfo.users)
    setAssignedUsers(licenseInfo.assignedUsers)
  }

  const handleSave = async () => {
    const saveAssigned = await fetch(`${ecosphere}/api/org/distribute`, {
      method: 'POST',
      headers: {
        'Authorization': `JWT ${JSON.parse(localStorage.getItem('token'))}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
          customerID: JSON.parse(localStorage.getItem('customerID')),
          assignedUsers: assignedUsers
      })
    })
    if (!saveAssigned.ok) {
      const error = await saveAssigned.json()
      setError(error)
    } else {
      const updatedAssigned = await saveAssigned.json()
      await getLicenseInfo()
    }
  }

  const handleCheck = (user) => {
    if (assignedUsers.includes(user)) {
      const newAssigned = assignedUsers.filter((assigned) => assigned !== user)
      setAssignedUsers(newAssigned)
    } else {
      setAssignedUsers([...assignedUsers, user])
    }
  }

  useEffect(() => {
    getLicenseInfo()
  }, [])
  
  return (
    <div className="distribution-page">
      <div className="license-info">
        {error.length > 0 && <p>{error}</p>}
        <p className="license-info-item">{total - available} / {total} Licenses Remaining</p>
        <Button text="Save" handler={() => handleSave()} />
      </div>
      {users.map((user, idx) => {
        return (
          <div className="user" >
            <p>{user}</p>
            <input type="checkbox" checked={assignedUsers.includes(user)} onClick={() => handleCheck(user)} />
          </div>
        )
      })}
    </div>
  )
}



export default function Stripe({ecosphere}) {
  let [owner, setOwner] = useState(false);
  let [hasSub, setHasSub] = useState(false);
  let [quantity, setQuantity] = useState(false);
  let [distribute, setDistribute] = useState(false);
  const handleCheckout = async () => {
    const linkData = await fetch(`${ecosphere}/api/stripe/create-checkout-session`, {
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

  useEffect(() => {
    // Check to see if this is a redirect back from Checkout
    // const query = new URLSearchParams(window.location.search);

    // if (query.get('success')) {
    //   setSuccess(true);
    //   setSessionId(query.get('session_id'));
    // }

    // if (query.get('canceled')) {
    //   setSuccess(false);
    //   setMessage(
    //     "Order canceled -- continue to shop around and checkout when you're ready."
    //   );
    // }
    if (JSON.parse(localStorage.getItem('role')) == 0) {
      setOwner(true)
      if (localStorage.getItem('hasSub')) setHasSub(JSON.parse(localStorage.getItem('hasSub')))
    }
  }, []);

  const manageSub = (
    <div>
      {hasSub ? <SuccessDisplay setDistribute={setDistribute} setQuantity={setQuantity} handlePortal={() => handlePortal()} /> : <ProductDisplay handleCheck={() => handleCheckout()} />}
    </div>
  )

  return (
    <div>
      {owner ? manageSub : 
        <button id="checkout-and-portal-button" onClick={() => {setDistribute(true)}}>
          Distribute Licenses
        </button>}
        {distribute ? <DistributeLicenses ecosphere={ecosphere} /> : null}
        {quantity ? <QuantityPage ecosphere={ecosphere} /> : null}
    </div>
  )
}

// export default function App() {
//   const [clientSecret, setClientSecret] = useState("");

//   useEffect(() => {
//     // Create PaymentIntent as soon as the page loads
//     // fetch("/create-payment-intent", {
//     //   method: "POST",
//     //   headers: { "Content-Type": "application/json" },
//     //   body: JSON.stringify({ items: [{ id: "xl-tshirt" }] }),
//     // })
//     //   .then((res) => res.json())
//     //   .then((data) => setClientSecret(data.clientSecret));
//   }, []);
//   const createIntent = () => {

//     fetch("/create-payment-intent", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ items: [{ id: "xl-tshirt" }] }),
//     })
//       .then((res) => res.json())
//       .then((data) => setClientSecret(data.clientSecret));
//   }

//   const redirect = async () => {
//     await fetch("/create-customer-portal-session", {
//       method: "POST",
//     })
//   }

//   const appearance = {
//     theme: 'stripe',
//   };
//   const options = {
//     clientSecret,
//     appearance,
//   };

//   return (
//     <div className="App">
//       {clientSecret && (
//         <Elements options={options} stripe={stripePromise}>
//           <CheckoutForm />
//         </Elements>
//       )}
//           <button onClick={() => createIntent()} >click</button>
//   <button onClick={() => redirect()}>Manage billing</button>
//     </div>
//   );
// }
