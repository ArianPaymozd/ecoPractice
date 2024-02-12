import AsyncStorage from '@react-native-async-storage/async-storage';
import { gridArea } from '../../layoutHelpers';
import { CardForm, StripeProvider, confirmPaymentSheetPayment, useStripe } from '@stripe/stripe-react-native';
import { useEffect, useState } from 'react';
import { Button, View, Text, StyleSheet, Pressable, TouchableOpacity } from 'react-native';
import NumericInput from 'react-native-numeric-input';
import { useGlobalState } from '../Context';
import { Alert } from 'react-native';
import { checkOrg } from '../helpers/fetchHelpers';
import { useUniversalState } from '../../Context';

import EcoBack from '../assets/icons/EcoBack.svg';
import EcoSubLicense from '../assets/icons/EcoSubLicense.svg';
import EcoAddLicense from '../assets/icons/EcoAddLicense.svg';
import EcoAppPageArrow from '../assets/icons/EcoAppPageArrow.svg';
import Config from '../../Config';

const Stripe = ({ toggler }) => {
  const { deviceHeight, deviceWidth, setShowMainNav, } = useGlobalState();

  const publishableKey = Config.STRIPE_KEY;
  const { orgCode, orgs, setHasRequest, setOrgCode, setOrgs } = useGlobalState();
  const { userEmail, setLogo, setBuffering, setBufferProgress, setShowBufferProgress, setPopupMsgState, setClearPopupState } = useUniversalState();
  const { initPaymentSheet, presentPaymentSheet } = useStripe();
  const [loading, setLoading] = useState(false);
  const [app, setApp] = useState(0);
  const [appName, setAppName] = useState('');
  const [quantity, setQuantity] = useState(0);
  const [showPopup, setShowPopup] = useState(false);
  const REACT_APP_ECOSPHERE_SERVER = Config.ECOSPHERE_SERVER;

  const appColors = ['#a9c7e1', '#bface4', '#dcc38c'];

  const fetchPaymentSheetParams = async () => {
    const customerID = JSON.parse(await AsyncStorage.getItem('customerID'));
    const response = await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/stripe/payment-sheet`, {
      method: 'POST',
      headers: {
        Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        customerID: customerID,
        quantity: parseInt(orgs.filter((org) => org.orgCode === orgCode)[0].licenses.total[names[app]]) + parseInt(quantity),
        app: app,
      }),
    });
    const { paymentIntent, ephemeralKey, customer } = await response.json();

    return {
      paymentIntent,
      ephemeralKey,
      customer,
    };
  };

  const initializePaymentSheet = async () => {
    const { paymentIntent, ephemeralKey, customer } = await fetchPaymentSheetParams();
    console.log(paymentIntent, ephemeralKey, customer);

    const { error } = await initPaymentSheet({
      merchantDisplayName: 'Example, Inc.',
      customerId: customer,
      customerEphemeralKeySecret: ephemeralKey,
      paymentIntentClientSecret: paymentIntent,
      // Set `allowsDelayedPaymentMethods` to true if your business can handle payment
      //methods that complete payment after a delay, like SEPA Debit and Sofort.
      allowsDelayedPaymentMethods: true,
      defaultBillingDetails: {
        name: 'Jane Doe',
      },
    });
    if (error) {
      console.log(error);
    }
    if (!error) {
      setLoading(true);
    }
  };

  const openPaymentSheet = async () => {
    await initializePaymentSheet();
    await presentPaymentSheet();
    const { error } = await confirmPaymentSheetPayment();
    setShowBufferProgress(true)
    setBuffering(true);
    const interval = setInterval(() => {
      setBufferProgress((prev) => prev + .2);
    }, 1000)
    setTimeout(async () => {
      clearInterval(interval);
      setBufferProgress(0);
      setBuffering(false);
      setShowBufferProgress(false);
      await checkOrg(setLogo, userEmail, setOrgCode, setOrgs, setHasRequest, false, orgCode);
      setPopupMsgState({ message: `Success: Added ${quantity} licenses`, success: true });
      setClearPopupState(true);
      setShowMainNav(true);
      toggler(false);
    }, 5000)
  };

  const names = ['ecoScan', 'ecoSnap', 'ecoDocs'];
  const renderPrice = () => {
    let newPrice = 0;
    let oldPrice = 0
    const total =  orgs.filter((org) => org.orgCode === orgCode)[0].licenses.total[names[app]]
    const newTotal =  orgs.filter((org) => org.orgCode === orgCode)[0].licenses.total[names[app]] + quantity
    switch (app) {
      case 0:
        for (let i = 1; i <= newTotal; i++) {
          if (newTotal === 1) {
            newPrice += 58.99;
          } else if ((newTotal >= 2) & (newTotal <= 5)) {
            newPrice += 68.99;
          } else {
            newPrice += 88.99;
          }
        }
        for (let i = 1; i <= total; i++) {
          if (total === 1) {
            oldPrice += 58.99;
          } else if ((total >= 2) & (total <= 5)) {
            oldPrice += 68.99;
          } else {
            oldPrice += 88.99;
          }
        }
        break;
      case 1:
        for (let i = 1; i <= newTotal; i++) {
          if (newTotal === 1) {
            newPrice += 12.99;
          } else if ((newTotal >= 2) & (newTotal <= 5)) {
            newPrice += 24.99;
          } else {
            newPrice += 49.99;
          }
        }
        for (let i = 1; i <= total; i++) {
          if (total === 1) {
            oldPrice += 12.99;
          } else if ((total >= 2) & (total <= 5)) {
            oldPrice += 24.99;
          } else {
            oldPrice += 49.99;
          }
        }
        break;
      case 2:
        for (let i = 1; i <= newTotal; i++) {
          if (newTotal === 1) {
            newPrice += 19.99;
          } else if ((newTotal >= 2) & (newTotal <= 5)) {
            newPrice += 39.99;
          } else {
            newPrice += 79.99;
          }
        }
        for (let i = 1; i <= total; i++) {
          if (total === 1) {
            oldPrice += 19.99;
          } else if ((total >= 2) & (total <= 5)) {
            oldPrice += 39.99;
          } else {
            oldPrice += 79.99;
          }
        }
        break;
    }
    const time = Date.now() / 1000
    const totalTime = orgs.filter((org) => org.orgCode === orgCode)[0].licenses.lastPayment ? orgs.filter((org) => org.orgCode === orgCode)[0].licenses.nextPayment[names[app]] - orgs.filter((org) => org.orgCode === orgCode)[0].licenses.lastPayment[names[app]] : 0
    const timeRemaining = (orgs.filter((org) => org.orgCode === orgCode)[0].licenses.nextPayment[names[app]] - time) / totalTime
    // const timeElapsed = orgs.filter((org) => org.orgCode === orgCode)[0].licenses.lastPayment ? (time - orgs.filter((org) => org.orgCode === orgCode)[0].licenses.lastPayment[names[app]]) / totalTime : 0
    const proratedPrice = (oldPrice * timeRemaining * -1) + (newPrice * timeRemaining)
    console.log( (oldPrice * timeRemaining * -1), (newPrice * timeRemaining))
    // return <Text style={{ color: 'white' }}>${price.toFixed(2)} per month</Text>;
    return total === 0 ? newPrice.toFixed(2) : proratedPrice.toFixed(2);
  };

  useEffect(() => {
    setAppName(names[app]);
  }, [app]);

  return (
    <StripeProvider
      publishableKey={publishableKey}
      urlScheme='https://ecoanalytics.org' // required for 3D Secure and bank redirects
    >
      {showPopup && (
        <Pressable
          style={{ ...gridArea(844, 9, [0, 0, 844, 9]), backgroundColor: 'rgba(0, 0, 0, 0.76)', zIndex: 99 }}
          onPress={() => setShowPopup(false)}
        ></Pressable>
      )}
      {showPopup && (
        <View
          style={{ ...gridArea(844, 9, [282, 1, 561, 8]), zIndex: 999, ...styles.popup, borderColor: appColors[app] }}
        >
          <View style={{ justifyContent: 'space-between', flexDirection: 'row', alignItems: 'center' }}>
            <View>
              <Text style={{ fontSize: 16, fontFamily: 'Poppins-SemiBold', color: '#f1f1f1', marginBottom: 10 }}>
                {appName} License
              </Text>
              <Text style={{ color: '#ededed', fontFamily: 'Poppins-Italic', fontSize: 13 }}>Charged monthly</Text>
            </View>
            <View
              style={{
                borderRadius: 99999,
                backgroundColor: '#f1f1f1',
                justifyContent: 'space-between',
                paddingHorizontal: 12,
                height: 32,
                width: 100,
                alignItems: 'center',
                flexDirection: 'row',
              }}
            >
              <TouchableOpacity
                onPress={() => {if (quantity > 0) setQuantity((prev) => prev - 1)}}
                style={{ height: 24, width: 24, justifyContent: 'center' }}
              >
                <EcoSubLicense />
              </TouchableOpacity>
              <Text style={{ color: '#1e1e1e', fontFamily: 'Poppins-SemiBold', fontSize: 16 }}>{quantity}</Text>
              <TouchableOpacity
                onPress={() => setQuantity((prev) => prev + 1)}
                style={{ height: 24, width: 24, justifyContent: 'center', alignItems: 'flex-end' }}
              >
                <EcoAddLicense />
              </TouchableOpacity>
            </View>
          </View>
          <View
            style={{
              flexDirection: 'row',
              marginTop: 52,
              justifyContent: 'space-between',
              borderBottomWidth: 0.5,
              borderColor: '#cccccc',
              paddingBottom: 8,
            }}
          >
            <Text style={{ color: '#ededed', fontFamily: 'Poppins-Medium', fontSize: 16 }}>Total</Text>
            <Text style={{ fontSize: 14, fontFamily: 'Poppins-SemiBold', color: '#f1f1f1' }}>${renderPrice()}</Text>
          </View>
          <TouchableOpacity
            onPress={() => openPaymentSheet()}
            style={{
              marginTop: 32,
              borderRadius: 9999,
              backgroundColor: appColors[app],
              paddingVertical: 13,
              width: deviceWidth - 72,
              alignItems: 'center',
            }}
          >
            <Text style={{ fontSize: 14, fontFamily: 'Poppins-Bold', color: '#f1f1f1' }}>Checkout</Text>
          </TouchableOpacity>
        </View>
      )}
      <View style={{ ...gridArea(844, 9, [0, 0, 844, 9]), backgroundColor: '#1e1e1e' }}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'flex-start',
            alignItems: 'center',
            ...gridArea(844, 9, [76, 1, 118, 8]),
          }}
        >
          <TouchableOpacity onPress={() => {toggler(false); setShowMainNav(true)}} style={{ width: 27 }}>
            <EcoBack />
          </TouchableOpacity>
          <Text style={{ fontSize: 26, fontFamily: 'Poppins-SemiBold', color: '#f1f1f1' }}>Storefront</Text>
        </View>
        <View style={{ ...gridArea(844, 9, [124, 1, 144, 8]), flexDirection: 'row' }}>
          <View style={{ width: 27 }}></View>
          <Text style={{ fontSize: 13, fontFamily: 'Poppins-Medium', color: '#ededed' }}>
            Purchase licenses for your organization.
          </Text>
        </View>
        {/* <TouchableOpacity
          onPress={() => {
            setApp(0);
            setShowPopup(true);
          }}
          style={{
            ...gridArea(844, 9, [180, 1, 244, 8]),
            ...styles.appBox,
            backgroundColor: '#a9c7e1',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexDirection: 'row',
          }}
        >
          <Text style={{ ...styles.appText }}>ecoScan</Text>
          <View style={{ alignItems: 'center', flexDirection: 'row' }}>
            <View style={{ marginRight: 12 }}>
              <Text style={{ color: '#1e1e1e', fontFamily: 'Poppins-Italic', fontSize: 13 }}>
                Starting at{' '}
                <Text style={{ fontSize: 14, fontFamily: 'Poppins-SemiBold', color: '#1e1e1e' }}>$59.95</Text>
              </Text>
            </View>
            <EcoAppPageArrow />
          </View>
        </TouchableOpacity> */}
        <TouchableOpacity
          onPress={() => {
            setApp(1);
            setShowPopup(true);
          }}
          style={{
            ...gridArea(844, 9, [180, 1, 244, 8]),
            ...styles.appBox,
            backgroundColor: '#bface4',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexDirection: 'row',
          }}
        >
          <Text style={{ ...styles.appText }}>ecoSnap</Text>
          <View style={{ alignItems: 'center', flexDirection: 'row' }}>
            <View style={{ marginRight: 12 }}>
              <Text style={{ color: '#1e1e1e', fontFamily: 'Poppins-Italic', fontSize: 13 }}>
                Starting at{' '}
                <Text style={{ fontSize: 14, fontFamily: 'Poppins-SemiBold', color: '#1e1e1e' }}>$10.50</Text>
              </Text>
            </View>
            <EcoAppPageArrow />
          </View>
        </TouchableOpacity>
        {/* <TouchableOpacity
          onPress={() => {
            setApp(2);
            setShowPopup(true);
          }}
          style={{
            ...gridArea(844, 9, [340, 1, 404, 8]),
            ...styles.appBox,
            backgroundColor: '#dcc38c',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexDirection: 'row',
          }}
        >
          <Text style={{ ...styles.appText }}>ecoDocs</Text>
          <View style={{ alignItems: 'center', flexDirection: 'row' }}>
            <View style={{ marginRight: 12 }}>
              <Text style={{ color: '#1e1e1e', fontFamily: 'Poppins-Italic', fontSize: 13 }}>
                Starting at{' '}
                <Text style={{ fontSize: 14, fontFamily: 'Poppins-SemiBold', color: '#1e1e1e' }}>$20.00</Text>
              </Text>
            </View>
            <EcoAppPageArrow />
          </View>
        </TouchableOpacity> */}
        {/* <Button title='ecoScan' onPress={() => setApp(0)} />
        <Button title='ecoSnap' onPress={() => setApp(1)} />
        <Button title='ecoDocs' onPress={() => setApp(2)} /> */}
        {/* <NumericInput
          value={quantity}
          onChange={(value) => setQuantity(value)}
          onLimitReached={(isMax, msg) => console.log(isMax, msg)}
          totalWidth={50}
          totalHeight={30}
          iconSize={25}
          step={1}
          valueType='real'
          rounded
          textColor='#B0228C'
          iconStyle={{ color: 'white' }}
          rightButtonBackgroundColor='#EA3788'
          leftButtonBackgroundColor='#E56B70'
        /> */}
        {/* {renderPrice()} */}
        {/* <Button
          // disabled={!loading}
          title='Checkout'
          onPress={openPaymentSheet}
        /> */}
      </View>
    </StripeProvider>
  );
};

const styles = StyleSheet.create({
  appBox: {
    borderRadius: 11,
    padding: 20,
  },

  appText: {
    fontSize: 16,
    fontFamily: 'Poppins-SemiBold',
    color: '#1e1e1e',
  },

  popup: {
    borderRadius: 7,
    borderWidth: 2,
    backgroundColor: '#1e1e1e',
    paddingVertical: 32,
    paddingHorizontal: 20,
  },
});

export default Stripe;
