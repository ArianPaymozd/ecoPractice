import { ContextProvider } from './Context';
import RenderPage from './pages/RenderPage';
import './sass/style.js'

function Ecosphere() {
  return (
    <ContextProvider><RenderPage /></ContextProvider>
    
  );
}

export default Ecosphere;
