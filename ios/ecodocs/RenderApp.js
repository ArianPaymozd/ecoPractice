import { useUniversalState } from "../Context";
import { useGlobalState } from "./Context";
import Consume from "./consume/Consume";
import Create from "./create/Create";
import InitialLoading from "./create/InitialLoading/InitalLoading";
import Templates from "./create/Templates/Templates";
import Leaving from "./global/Leaving";

const RenderApp = () => {
  const {
    userRole
  } = useUniversalState();

  const {
    userState, setUserState,
    showLeaving, showLoading,
    showTemplatePage,
  } = useGlobalState();

  return (
    <>
      {
        userState === 0 && !showLoading && !showTemplatePage &&  <Create />
      }
      {
        userState === 1 && <Consume />
      }
      {
        showLeaving && <Leaving />
      }
      {
        showLoading && <InitialLoading/>
      }
      {
        showTemplatePage && <Templates />
      }
    </>
  );
}

export default RenderApp;