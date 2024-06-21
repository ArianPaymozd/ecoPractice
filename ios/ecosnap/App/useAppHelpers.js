import { useEffect } from 'react';
import { useGlobalState } from '../Context';
import { useUniversalState } from '../../Context';
import Upload from '../Upload/Upload';
import Gallery from '../Gallery/Gallery';
import MapComponent from '../Map/MapComponent';
import Export from '../Export/Export';
import Opening from '../Opening/Opening';

const useAppHelpers = () => {

// CONTEXT VALUES
    const {
        omnibarSelectionState,
    } = useGlobalState();
    const { 
        stationID, 
        setBuffering, 
        updateStations, 
        projectID,
        images
    } = useUniversalState();

    const {
        getStations,
        setOmnibarSelectionState,
        setOpeningShowed,
        setShowMainNav,
        setCurStation,
        setCurImages,
        setDate1,
    } = useGlobalState();




// useEffects
    useEffect(() => {
        hasPictures();
    }, []);




// HANDLERS
    const hasPictures = async () => {
        setBuffering(true);
        const stationImages = images.filter((image) => image.stationID === stationID);
        if (!stationImages.length) {
            setOmnibarSelectionState('open');
            setShowMainNav(false);
            setOpeningShowed(true);
        } else {
            setOmnibarSelectionState('gallery');
        }
        setBuffering(false);
    };

    const handleRefresh = async () => {
        const {stations, images} = await updateStations(projectID, true);
        if (stationID.length > 0) {
            const cur = stations.find((station) => station.stationID === stationID)[0];
            const curImgs = images.filter((image) => image.stationID === stationID);
            setCurStation(cur);
            setCurImages(curImgs);
            setDate1(Object.keys(cur.stationData)[0]);
        }
    };




// RENDERS
    const render = () => {
        switch (omnibarSelectionState) {
        case 'upload':
            return <Upload />;
        case 'gallery':
            return <Gallery />;
        case 'map':
            return <MapComponent />;
        case 'export':
            return <Export />;
        case 'open':
            return <Opening />;
        }
    };


    return {
        hasPictures,
        handleRefresh,
        render
    }
}

export default useAppHelpers;