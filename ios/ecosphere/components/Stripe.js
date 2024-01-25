import AsyncStorage from '@react-native-async-storage/async-storage';
import { CardForm, StripeProvider, confirmPaymentSheetPayment, useStripe } from '@stripe/stripe-react-native';
import { useEffect, useState } from 'react';
import { Button, View, Text } from 'react-native';
import NumericInput from 'react-native-numeric-input';
import { useGlobalState } from '../Context';
import { Alert } from 'react-native';
import { checkOrg } from '../helpers/fetchHelpers';
import { useUniversalState } from '../../Context';

const Stripe = () => {
  const publishableKey =
    'pk_test_51OAGUgJ9bfDVQdY8MpQNxtSFZnDGwwWD714ArMb40UoOicr67x2bcoEafRs8722DX7WPbjwXnePmbkgjpCgwi5an00wyUlpSBd';
  const { orgCode, orgs, setHasRequest, setOrgCode, setOrgs } = useGlobalState();
  const { userEmail, setLogo } = useUniversalState();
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
    const { error } = await confirmPaymentSheetPayment();
    await checkOrg(
      setLogo,
      userEmail,
      setOrgCode,
      setOrgs,
      setHasRequest
    )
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
    return <Text style={{ color: 'white' }}>${price.toFixed(2)} per month</Text>;
  };

  useEffect(() => {
    setQuantity(orgs.filter((org) => org.orgCode === orgCode)[0].totalLicences);
  }, []);

  return (
    <StripeProvider
      publishableKey={publishableKey}
      urlScheme='https://ecoanalytics.org' // required for 3D Secure and bank redirects
    >
      <View>
        <Button title='ecoScan' onPress={() => setApp(0)} />
        <Button title='ecoSnap' onPress={() => setApp(1)} />
        <Button title='ecoDocs' onPress={() => setApp(2)} />
        <NumericInput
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
        />
        {renderPrice()}
        <Button
          // disabled={!loading}
          title='Checkout'
          onPress={openPaymentSheet}
        />
      </View>
    </StripeProvider>
  );
};

export default Stripe;
