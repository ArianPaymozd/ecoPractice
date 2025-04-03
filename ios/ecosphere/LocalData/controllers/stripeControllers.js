import mongoose from 'mongoose';
import Stripe from 'stripe';
import * as dotenv from 'dotenv';
import TrialSchema from '../models/trialModel.js';
import {  giveTrial } from './userController.js';
import { updateLicense } from './orgController.js';
import Trial2Schema from '../models/trial2Model.js';
const Trial = mongoose.model('Trial2', Trial2Schema);
dotenv.config({path: `.env.${process.env.NODE_ENV}`})
const stripe = new Stripe(process.env.NODE_STRIPE_KEY);

const YOUR_DOMAIN = process.env.NODE_ECOSPHERE_FRONT;

export const generateKeys = async (req, res) => {
  const {quantity, password} = req.body
  if (password !== "shitdickfuck") return res.status(400).json("NAH")
  let keys = await Trial.find()
  console.log(keys)
  let newKeys = []
  if (req.body.keys === undefined) {
    let i = 0
    while (i < quantity) {
      let newKey = [...Array(16)]
      .map(() => Math.floor(Math.random() * 16).toString(16))
      .join('')
      while (keys[0].keys.some(key => key.key === newKey) || newKeys.some(key => key.key === newKey)) {
        newKey = [...Array(16)]
        .map(() => Math.floor(Math.random() * 16).toString(16))
        .join('')
      }
      newKeys.push({
        key: newKey,
        used: false,
        assigned: true
      })
      i++
    }
  } else {
    newKeys = req.body.keys
  }
  for (const key of newKeys) {
    let newKey = new Trial(key);
    await newKey.save();
  }
  res.json(created);
}

export const assignKey = async (req, res) => {
  const {loop, code} = req.body
  if (loop === true) {
    const trials = await Trial.find()
    for (const trial of trials) {
      await Trial.findOneAndUpdate(
        { key:  trial.key},
        {
          $set: {[`${req.body.attr}`] : true} 
        }
      );
    }
  } else {
    await Trial.findOneAndUpdate(
      { key:  code},
      {
        $set: {[`${req.body.attr}`] : true} 
      }
    );

  }
  res.json(loop)
}

export const checkTrial = async (req, res) => {
    const keys = await Trial.find()
    if (keys.some(key => key.key === req.body.key && !key.used)) {
      return res.status(200).json({message: "Valid trial key", valid: true})
    }else {
      return res.status(400).json({message: "Invalid trial key", valid: false})
    }

}

export const createCheckoutSession =  async (req, res) => {
  const session = await stripe.checkout.sessions.create({   
    customer: req.body.customerID,
    billing_address_collection: 'auto',
    line_items: [
      {
        price: prices.data[0].id,
        adjustable_quantity: {enabled: true, minimum: 1, maximum: 10},
        quantity: 1,
      },
    ],
    payment_method_collection: 'if_required',
    mode: 'subscription',
    success_url: `${process.env.NODE_ECOSPHERE_SERVER}/checkout`,
    cancel_url: `${process.env.NODE_ECOSPHERE_SERVER}/checkout`,
  });
  res.json(session.url);
};

export const saveTrial = async (req, res) => {
  const auth = await fetch(`${process.env.NODE_ECOSPHERE_SERVER}/api/jwt`, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'authorization': `JWT ${req.params.auth}`
    }
  })
  if (!auth.ok) {
    return res.json(auth)
  } else {
    console.log(req.params)
    await Trial.findOneAndUpdate(
      { key:  req.params.key},
      {
        $set: {[`used`] : true} 
      }
    );
    if (req.params.status === 'canceled') await giveTrial(req.params.customerID)
    return res.redirect(YOUR_DOMAIN)
  }
}

export const createPortalSession = async (req, res) => {
    const portalSession = await stripe.billingPortal.sessions.create({
      customer: req.body.customerID,
      return_url: process.env.NODE_ECOSPHERE_FRONT,
    });
  
    res.json(portalSession.url);
  };

export const updateSubQuantity = async (req, res) => {
  const subscriptionData = await stripe.subscriptions.search({
    query: `status:\'active\' AND metadata[\'customer\']:\'${req.body.customerID}\'`
  })
  // const schedule = await stripe.subscriptionSchedules.create({
  //   customer: req.body.customerID,
  //   start_date: subscriptionData.data[0].current_period_end,
  //   end_behavior: 'release',
  //   phases: [
  //     {
  //       items: [
  //         {
  //           price: subscriptionData.data[0].items.data[0].price.id,
  //           quantity: req.body.quantity,
  //         },
  //       ],
  //       iterations: 1,
  //     },
  //   ],
  // });
  // await stripe.subscriptions.update(subscriptionData.data[0].id, {
  //   subscription_schedule: schedule.id,
  // });
  await stripe.subscriptions.update(
    subscriptionData.data[0].id,
    {
      quantity: req.body.quantity,
      proration_date: subscriptionData.data[0].current_period_end,
    }

  ) 

  // await updateLicense(req.body.customerID, req.body.quantity, req.body.app, subscriptionData.data[0].current_period_end)

  res.json("Success")
}

export const getPaymentInfo = async (req, res) => {
  const paymentMethods = await stripe.paymentMethods.list({
    customer: req.body.customerID,
    type: 'card',
  });
  res.json(paymentMethods.data[0].card.last4)
}

export const extendTrial = async (req, res) => {
  if (req.body.password !== "#TeamRicoForever!12") return res.json("NO")
  for (const customerID of req.body.customerIDs) {
    const subscriptionData = await stripe.subscriptions.search({
      query: `status:\'trialing\' AND metadata[\'customer\']:\'${customerID}\'`
    })
    if (subscriptionData.data.length === 0) {
      const prices = await stripe.prices.list({
        product: process.env.NODE_STRIPE_PRODUCT
      });
      await stripe.subscriptions.create({
        customer: customerID,
        items: [
          {
            price: prices.data[0].id,
          },
        ],
        trial_period_days: 30,
        payment_settings: {
          save_default_payment_method: 'on_subscription',
        },
        trial_settings: {
          end_behavior: {
            missing_payment_method: 'pause',
          },
        },
      });
    } else {
      await stripe.subscriptions.update(
        subscriptionData.data[0].id,
        {
          trial_end: subscriptionData.data[0].trial_end + 2592000
        }
      );
    }

  }
  res.end()
}

export const sendPaymentPage = async (req, res) => {
  // Use an existing Customer ID if this is a returning customer.
  const products = [process.env.NODE_STRIPE_PRODUCT_SCAN, process.env.NODE_STRIPE_PRODUCT_SNAP, process.env.NODE_STRIPE_PRODUCT_DOCS]
  const prices = await stripe.prices.list({
    product: products[req.body.app]
  });
  const ephemeralKey = await stripe.ephemeralKeys.create(
    {customer: req.body.customerID},
    {apiVersion: '2022-11-15'}
  );
  const subscriptionData = await stripe.subscriptions.search({
    query: `status:\'active\' AND metadata[\'customer\']:\'${req.body.customerID}\' AND metadata[\'product\']:\'${products[req.body.app]}\'`
  })
  if (subscriptionData.data.length === 0) {
    const subscription = await stripe.subscriptions.create({
      customer: req.body.customerID,
      items: [
        {
          price: prices.data[0].id,
          quantity: req.body.quantity
        },
      ],
      payment_behavior: 'default_incomplete',
      payment_settings: {
        save_default_payment_method: 'off',
      },
      expand: ['latest_invoice.payment_intent'],
    });

    res.json({
      paymentIntent: subscription.latest_invoice.payment_intent.client_secret,
      ephemeralKey: ephemeralKey.secret,
      customer: req.body.customerID,
    });
  } else {
    const subscription = await stripe.subscriptions.retrieve(
      subscriptionData.data[0].id,
    );
    
    let updatedItemParams = subscription.items.data.
        filter(item => item.price != prices.data[0].id). // find what to change
        map(item => {return { id:item.id, quantity: req.body.quantity}}) // change it
    
    const updatedSub = await stripe.subscriptions.update(
      subscriptionData.data[0].id,
        {
          quantity: req.body.quantity,
          payment_behavior: 'default_incomplete',
          proration_behavior: "always_invoice",
          expand: ['latest_invoice.payment_intent'],
        }
    ) 

    res.json({
      paymentIntent: updatedSub.latest_invoice.payment_intent.client_secret,
      ephemeralKey: ephemeralKey.secret,
      customer: req.body.customerID,
    });
  }
}


export const giveTrialsHelper = async (customerID, quantity, app, trialPeriod = 30) => {
  const products = {ecoScan: process.env.NODE_STRIPE_PRODUCT_SCAN, ecoSnap: process.env.NODE_STRIPE_PRODUCT_SNAP, ecoDocs: process.env.NODE_STRIPE_PRODUCT_DOCS}
  const prices = await stripe.prices.list({
    product: products[app]
  });
  await stripe.subscriptions.create({
    customer: customerID,
    items: [
      {
        price: prices.data[0].id,
        quantity: quantity,
      },
    ],
    trial_settings: {end_behavior: {missing_payment_method: 'create_invoice'}},
    trial_period_days: trialPeriod,
  });
}
