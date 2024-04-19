
import PreviewPage from './pages/PreviewPage';
import RequestPage from './pages/RequestPage';
import useAlertHelpers from './useAlertHelpers';


const Alerts = () => {
  const helpers = useAlertHelpers()

  const {
    showPreview,
  } = helpers



  return (
    <>
      <RequestPage useAlertHelpers={helpers} />
      {showPreview && <PreviewPage useAlertHelpers={helpers} />}
    </>
  );
};

export default Alerts;
