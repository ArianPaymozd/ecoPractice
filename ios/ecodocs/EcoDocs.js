import { useUniversalState } from "../Context";
import { ContextProvider, useGlobalState } from "./Context";
import RenderApp from "./RenderApp";
import Consume from "./consume/Consume";
import Create from "./create/Create";

const Ecodocs = () => {
  const {
    userRole
  } = useUniversalState();

  return (
    <ContextProvider>
      <RenderApp />
    </ContextProvider>
  );
}

export default Ecodocs;