import { TouchableWithoutFeedback } from "react-native";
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
      <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
        <RenderApp />
      </TouchableWithoutFeedback>
    </ContextProvider>
  );
}

export default Ecodocs;