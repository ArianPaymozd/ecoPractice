
import { Pressable, Text, TouchableOpacity, View, TextInput } from 'react-native';
import PreviewPage from './pages/PreviewPage';
import RequestPage from './pages/RequestPage';
import useAlertHelpers from './useAlertHelpers';
import { useDispatch, useSelector } from 'react-redux';
import { useUniversalState } from '../../../Context';
import { replaceEventColor } from '../../slices/projectRenderSlice';
import Picker from '../../../universalComponents/Picker';
import ColorPicker from '../../../universalComponents/ColorPicker';
import DataCenter from './pages/DataCenter';
import useProjectHelpers from '../Projects/useProjectHelpers';
import DataCenterCalendar from './pages/DataCenterCalendar';
import NewEvent from './pages/NewEvent';
import Invite from './pages/Invite';
import Location from './pages/Location';


const Alerts = () => {
  const {
    getResponsiveHeight,
    getResponsiveWidth,
		deviceHeight,
		deviceWidth,
		orgCode,
		isTablet,
  } = useUniversalState();

  const helpers = useAlertHelpers()

  const {
    showPreview,
    showDCDrag, setShowDCDrag,
    showDCCalendar, setShowDCCalendar,
    showNewEvent, setShowNewEvent,
    showInvite,
    showLocation, setShowLocation,
    showColorPicker, setShowColorPicker,
    mockEventColor, setMockEventColor,
    eventColor,



    eventColors,



    handleSelectedColor,




  } = helpers

  const dispatch = useDispatch();

  return (
    <>
      <DataCenter useAlertHelpers={helpers} />

      {showDCCalendar && <DataCenterCalendar useAlertHelpers={helpers} />}

      {showNewEvent && <NewEvent useAlertHelpers={helpers} />}

      {showInvite && <Invite useAlertHelpers={helpers} />}

      {showLocation && <Location useAlertHelpers={helpers} />}

      {showColorPicker && 
        <ColorPicker
          name='Select Color'
          selected={eventColor}
          toggler={setShowColorPicker}
          auto={true}
          set={handleSelectedColor}
          items={eventColors.map(color => (
            {
              label: color.label,
              value: color,
              color: color.color,
            }
          ))}
        />
      }

      {/* {showPreview && <PreviewPage useAlertHelpers={helpers} />} */}
    </>
  );
};

export default Alerts;
