import { useUniversalState } from "../Context";
import { useGlobalState } from "./Context";
import Consume from "./consume/Consume";
import Create from "./create/Create";
import Leaving from "./global/Leaving";

const RenderApp = () => {
  const {
    userRole
  } = useUniversalState();

  const {
    userState, setUserState,
    showLeaving
  } = useGlobalState();

  return (
    <>
      {
        userState === 0 && <Create />
      }
      {
        userState === 1 && <Consume />
      }
      {
        showLeaving && <Leaving />
      }
    </>
  );
}

export default RenderApp;