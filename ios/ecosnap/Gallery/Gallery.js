import { useGlobalState } from '../Context';

import { useUniversalState } from '../../Context';

import Picker from '../../universalComponents/Picker';
import useGalleryHelpers from './useGalleryHelpers.js.js';
import GalleryEdit from './pages/GalleryEdit';
import GalleryStatic from './pages/GalleryStatic';
import { View } from 'react-native';
import SingleGallery from './pages/SingleGallery';
import SingleGalleryEdit from './pages/SingleGalleryEdit';
import Lightbox from './popups/Lightbox';

const Gallery = () => {
  const { 
    date1, 
    setDate1, 
    date2, 
    setDate2, 
    dirInfo,
    curStation,
  } = useGlobalState();

  const {
    stationData,
    stationID,
    images
  } = useUniversalState();

  const helpers = useGalleryHelpers()
  const {
    dir, setDir,
    dateDropdown,
    dropdown1, setDropdown1,
    dropdown2, setDropdown2,
    directionDropdown, setDirectionDropdown,
    photoStationDropdown, setPhotoStationDropdown,
    editing,
    showLightbox,



    dirMap,



    handleStationPickerChange,
    handleSetDate1,
    handleSetDate2,
  } = helpers


  return (
    <>
      {editing && curStation.oneOff !== true && <GalleryEdit useGalleryHelpers={helpers} />}
      {editing && curStation.oneOff === true && <SingleGalleryEdit useGalleryHelpers={helpers} />}
      {!editing && curStation.oneOff !== true && <GalleryStatic useGalleryHelpers={helpers} />}
      {!editing && curStation.oneOff === true && <SingleGallery useGalleryHelpers={helpers} />}
      {dropdown1 &&
        <Picker
          selected={date1}
          set={handleSetDate1}
          items={dateDropdown}
          toggler={setDropdown1}
          name={date1.length ? 'Change Date' : 'Select a Date'}
        />
      }
      {dropdown2 &&
        <Picker
          selected={date2}
          set={handleSetDate2}
          items={dateDropdown}
          toggler={setDropdown2}
          name={date2.length ? 'Change Date' : 'Select Date'}
        />
      }
      {photoStationDropdown &&
        <Picker
          selected={stationID}
          set={handleStationPickerChange}
          items={stationData.filter(i => images.some(j => j.stationID === i.stationID && j.archived !== true)).map((station) => {
            return { label: station.stationName, value: station.stationID };
          })}
          toggler={setPhotoStationDropdown}
          name='Change Photo Station'
        />
      }
      {directionDropdown &&
        <Picker
          selected={dir}
          set={setDir}
          items={dirInfo[curStation.numDirections]}
          toggler={setDirectionDropdown}
          name='Change Cardinal Direction'
        />
      }
      {showLightbox && <Lightbox useGalleryHelpers={helpers} />}
    </>
  );
};


export default Gallery;
