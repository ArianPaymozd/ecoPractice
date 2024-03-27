
import { ContextProvider } from './Context';
import RenderPage from './pages/RenderPage';

function Ecosphere() {

  return (
    <ContextProvider>
      <RenderPage />
    </ContextProvider>
  );
}

export default Ecosphere;
