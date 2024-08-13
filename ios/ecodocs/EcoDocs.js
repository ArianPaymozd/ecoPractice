import { useUniversalState } from "../Context";
import { ContextProvider, useGlobalState } from "./Context";
import Consume from "./consume/Consume";
import Create from "./create/Create";

const Ecodocs = () => {
  const {
    userRole
  } = useUniversalState();

  return (
    <ContextProvider>
      {/* {
        userRole.role < 2 && <Create />
      } */}
      {
        userRole.role !== 2 && <Consume />
      }
    </ContextProvider>
  );
}

export default Ecodocs;