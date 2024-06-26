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
    previewAssetImages,



    dirs,
  } = useAlertHelpers



  return (
    <>
      {previewAssetImages.filter(i => i.archived !== true).map((image, idx) => {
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
              {image.date}
            </Text>
            <ImageLoader
              style={{
                width: getResponsiveWidth(358),
                height: getResponsiveHeight(159),
                borderRadius: 7,
              }}
              img={image.imageLink}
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
              {dirs.find((dir) => dir.dirID === image.dirID).label}
            </Text>
          </>
        );
      })}
    </>
  );
};

export default PreviewImages;
