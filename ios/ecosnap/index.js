import { ContextProvider } from './Context';
import App from './App';

const Ecosnap = () => {
  return (
    <ContextProvider>
      <App />
    </ContextProvider>
  );
};

export default Ecosnap;
