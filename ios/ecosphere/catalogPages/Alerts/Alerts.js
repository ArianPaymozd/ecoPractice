
import PreviewPage from './pages/PreviewPage';
import RequestPage from './pages/RequestPage';
import useAlertHelpers from './useAlertHelpers';
import DataCenter from './pages/DataCenter';
import useProjectHelpers from '../Projects/useProjectHelpers';


const Alerts = () => {
  const helpers = useAlertHelpers()

  const {
    showPreview,
  } = helpers



  return (
    <>
      <DataCenter useProjectHelpers={useProjectHelpers} />
      {/* {showPreview && <PreviewPage useAlertHelpers={helpers} />} */}
    </>
  );
};

export default Alerts;
