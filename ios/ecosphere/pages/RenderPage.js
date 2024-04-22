import React from 'react';
import { useGlobalState } from '../Context';
import Catalog from './Catalog/Catalog';
import LoadingScreen from './LoadingScreen/LoadingScreen';
import LoginPage from './Login/LoginPage';

const RenderPage = (props) => {
  const { pageState } = useGlobalState();
  switch (pageState) {
    case 0:
      return <LoadingScreen />;
    case 1:
      return <LoginPage />;
    case 3:
      return <Catalog />;
    default:
      return null;
  }
};

export default RenderPage;
