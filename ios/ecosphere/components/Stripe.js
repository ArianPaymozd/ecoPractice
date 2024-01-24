import AsyncStorage from '@react-native-async-storage/async-storage';
import { gridArea } from '../../layoutHelpers';
import { CardForm, StripeProvider, useStripe } from '@stripe/stripe-react-native';
import { useEffect, useState } from 'react';
import { Button, View, Text, StyleSheet, Pressable, TouchableOpacity, } from 'react-native';
import NumericInput from 'react-native-numeric-input';
import { useGlobalState } from '../Context';

import EcoBack from '../assets/icons/EcoBack.svg';

const Stripe = () => {
  const publishableKey =
    'pk_test_51OAGUgJ9bfDVQdY8MpQNxtSFZnDGwwWD714ArMb40UoOicr67x2bcoEafRs8722DX7WPbjwXnePmbkgjpCgwi5an00wyUlpSBd';
  const { orgCode, orgs } = useGlobalState();
  const { initPaymentSheet, presentPaymentSheet } = useStripe();
  const [loading, setLoading] = useState(false);
  const [app, setApp] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const REACT_APP_ECOSPHERE_SERVER = 'https://ecoanalytics.org';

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
        quantity: quantity,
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
  };

  const renderPrice = () => {
    let price = 0;
    switch (app) {
      case 0:
        for (let i = 1; i <= quantity; i++) {
          if (quantity === 1) {
            price += 59.95;
          } else if ((quantity >= 2) & (quantity <= 5)) {
            price += 69.95;
          } else {
            price += 109.95;
          }
        }
        break;
      case 1:
        for (let i = 1; i <= quantity; i++) {
          if (quantity === 1) {
            price += 10.5;
          } else if ((quantity >= 2) & (quantity <= 5)) {
            price += 20.93;
          } else {
            price += 50.2;
          }
        }
        break;
      case 2:
        for (let i = 1; i <= quantity; i++) {
          if (quantity === 1) {
            price += 20;
          } else if ((quantity >= 2) & (quantity <= 5)) {
            price += 30;
          } else {
            price += 90;
          }
        }
        break;
    }
    // return <Text style={{ color: 'white' }}>${price.toFixed(2)} per month</Text>;
    return <Text style={{ color: '#1e1e1e', fontFamily: 'Poppins-Italic', fontSize: 13 }}>Starting at <Text style={{fontSize: 14, fontFamily: 'Poppins-SemiBold', color: '#1e1e1e'}}>${price.toFixed(2)}</Text></Text>;
  };

  useEffect(() => {
    setQuantity(orgs.filter((org) => org.orgCode === orgCode)[0].totalLicences);
  }, []);

  return (
    <StripeProvider
      publishableKey={publishableKey}
      urlScheme='https://ecoanalytics.org' // required for 3D Secure and bank redirects
    >
      <View style={{ ...gridArea(844, 9, [0, 0, 844, 9]), backgroundColor: '#1e1e1e' }}>
        <View style={{ ...gridArea(844, 9, [0, 1, 844, 8])}}>
          <View style={{
            flexDirection: "row",
            justifyContent: "flex-start",
            alignItems: "center",
            ...gridArea(844, 9, [76, 1, 118, 8]),
          }}>
            <TouchableOpacity style={{width: 27}}>
              <EcoBack />
            </TouchableOpacity>
            <Text style={{ fontSize: 26, fontFamily: 'Poppins-SemiBold', color: '#f1f1f1'}}>Storefront</Text>
          </View>
          <View style={{...gridArea(844, 9, [124, 1, 144, 8]), flexDirection: "row",}}>
            <View style={{width: 27}}></View>
            <Text style={{fontSize: 13, fontFamily: 'Poppins-Medium', color: '#ededed'}}>Purchase licenses for your organization.</Text>
          </View>
          <Button title='ecoScan' onPress={() => setApp(0)} />
          <Button title='ecoSnap' onPress={() => setApp(1)} />
          <Button title='ecoDocs' onPress={() => setApp(2)} />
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
          {renderPrice()}
          {/* <Button
            // disabled={!loading}
            title='Checkout'
            onPress={openPaymentSheet}
          /> */}
        </View>
      </View>
    </StripeProvider>
  );
};

export default Stripe;
