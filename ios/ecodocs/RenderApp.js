import { useUniversalState } from "../Context";
import { useGlobalState } from "./Context";
import Consume from "./consume/Consume";
import Create from "./create/Create";

const RenderApp = () => {
  const {
    userRole
  } = useUniversalState();

  const {
    userState, setUserState,
  } = useGlobalState();

  return (
    <>
      {
        userState === 0 && <Create />
      }
      {
        userState === 1 && <Consume />
      }
    </>
  );
}

export default RenderApp;