import AsyncStorage from '@react-native-async-storage/async-storage';
import { gridArea } from '../../layoutHelpers';
import { CardForm, StripeProvider, useStripe } from '@stripe/stripe-react-native';
import { useEffect, useState } from 'react';
import { Button, View, Text, StyleSheet, Pressable, TouchableOpacity, } from 'react-native';
import NumericInput from 'react-native-numeric-input';
import { useGlobalState } from '../Context';

import EcoBack from '../assets/icons/EcoBack.svg';
import EcoSubLicense from '../assets/icons/EcoSubLicense.svg';
import EcoAddLicense from '../assets/icons/EcoAddLicense.svg';
import EcoAppPageArrow from '../assets/icons/EcoAppPageArrow.svg';

const Stripe = () => {
  const { deviceHeight, deviceWidth } = useGlobalState();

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
        <TouchableOpacity style={{...gridArea(844, 9, [180, 1, 244, 8]), ...styles.appBox, backgroundColor: '#a9c7e1', alignItems: 'center', justifyContent: 'space-between', flexDirection: 'row'}}>
          <Text style={{...styles.appText}}>ecoScan</Text>
          <View style={{alignItems: 'center', flexDirection: 'row'}}>
            <View style={{marginRight: 12}}>
              {renderPrice()}
            </View>
            <EcoAppPageArrow/>
          </View>
        </TouchableOpacity>
        <TouchableOpacity style={{...gridArea(844, 9, [260, 1, 324, 8]), ...styles.appBox, backgroundColor: '#bface4', alignItems: 'center', justifyContent: 'space-between', flexDirection: 'row'}}>
          <Text style={{...styles.appText}}>ecoSnap</Text>
          <View style={{alignItems: 'center', flexDirection: 'row'}}>
            <View style={{marginRight: 12}}>
              {renderPrice()}
            </View>
            <EcoAppPageArrow/>
          </View>
        </TouchableOpacity>
        <TouchableOpacity style={{...gridArea(844, 9, [340, 1, 404, 8]), ...styles.appBox, backgroundColor: '#dcc38c', alignItems: 'center', justifyContent: 'space-between', flexDirection: 'row'}}>
          <Text style={{...styles.appText}}>ecoDocs</Text>
          <View style={{alignItems: 'center', flexDirection: 'row'}}>
            <View style={{marginRight: 12}}>
              {renderPrice()}
            </View>
            <EcoAppPageArrow/>
          </View>
        </TouchableOpacity>
        <View style={{...styles.popup, borderColor: '#bface4'}}>
          <View style={{justifyContent: 'space-between', flexDirection: 'row', alignItems: 'center'}}>
            <View>
              <Text style={{fontSize: 16, fontFamily: 'Poppins-SemiBold', color: '#f1f1f1', marginBottom: 10}}>ecoSnap License</Text>
              <Text style={{color: '#ededed', fontFamily: 'Poppins-Italic', fontSize: 13}}>Charged monthly</Text>
            </View>
            <View style={{borderRadius: 99999, backgroundColor: '#f1f1f1', justifyContent: 'space-between', paddingHorizontal: 12, height: 32, width: 100, alignItems: 'center', flexDirection: 'row'}}>
              <EcoSubLicense />
              <Text>1</Text>
              <EcoAddLicense />
            </View>
          </View>
          <View style={{marginTop: 52, justifyContent: 'space-between', borderBottomWidth: 0.5, borderColor: '#cccccc', paddingBottom: 8}}>
            <Text style={{color: '#ededed', fontFamily: 'Poppins-Medium', fontSize: 16}}>Total</Text>
            {renderPrice()}
          </View>
          <View style={{marginTop: 32, borderRadius: 9999, color: '#bface4', paddingVertical: 13, width: deviceWidth - 36}}>
            <Text style={{}}>Checkout</Text>
          </View>
        </View>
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
