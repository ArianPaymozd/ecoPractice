import { Text } from 'react-native';
import { useUniversalState } from '../../../../Context';
import ImageLoader from '../../../../universalComponents/ImageLoader';

const PreviewImages = ({useAlertHelpers}) => {

  const {
    getResponsiveHeight,
    getResponsiveWidth,
  } = useUniversalState();


  const {
    previewAsset,



    dirs,
  } = useAlertHelpers



  return (
    <>
      {Object.keys(previewAsset.stationData).map((date, idx) => {
        return (
          <>
            <Text
              style={{
                color: '#CCCCCC',
                fontFamily: 'Poppins-SemiBold',
                fontSize: getResponsiveHeight(15),
                marginBottom: getResponsiveHeight(16),
              }}
            >
              {date}
            </Text>
            {dirs
              .filter(
                (i) =>
                  previewAsset.stationData[date][i.value] &&
                  previewAsset.stationData[date][i.value].fileData &&
                  previewAsset.stationData[date][i.value].fileData.length
              )
              .map((dir, dirIDX) => {
                return (
                  <>
                    <ImageLoader
                      style={{
                        width: getResponsiveWidth(358),
                        height: getResponsiveHeight(159),
                        borderRadius: 7,
                      }}
                      img={previewAsset.stationData[date][dir.value].fileData}
                    />
                    <Text
                      style={{
                        color: '#CCCCCC',
                        fontFamily: 'Poppins-Regular',
                        fontSize: getResponsiveHeight(14),
                        marginTop: getResponsiveWidth(8),
                        marginBottom: getResponsiveHeight(32),
                      }}
                    >
                      {dir.label}
                    </Text>
                  </>
                );
              })}
          </>
        );
      })}
    </>
  );
};

export default PreviewImages;
