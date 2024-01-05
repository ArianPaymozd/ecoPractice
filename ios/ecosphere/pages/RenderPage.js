import React from 'react';
import { useGlobalState } from '../Context';
import Catalog from './Catalog';
import LoadingScreen from './LoadingScreen';
import LoginPage from './LoginPage';
// import OrgJoin from './OrgJoin';
// import StripeStatusPage from './StripeStatusPage';
// import Trial from './Trial';

const RenderPage = (props) => {
  const { pageState } = useGlobalState();
  switch (pageState) {
    case 0:
      return <LoadingScreen />;
    case 1:
      return <LoginPage />;
    // case 2:
    //   return <OrgJoin />;
    case 3:
      return <Catalog />;
      // case 4:
      //   return <StripeStatusPage status={true} />
      // case 5:
      //   return <StripeStatusPage status={false} />
      // case 6:
      //   return <Trial/>
      // default:
      return null;
  }
};

export default RenderPage;
