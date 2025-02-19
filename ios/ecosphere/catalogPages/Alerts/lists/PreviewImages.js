import { Text } from 'react-native';
import { useUniversalState } from '../../../../Context';
import ImageLoader from '../../../../universalComponents/ImageLoader';

const PreviewImages = ({useAlertHelpers}) => {

  const {
    getResponsiveHeight,
    getResponsiveWidth,
    timeConverter,
  } = useUniversalState();


  const {
    previewAsset,
    previewAssetImages,



    dirs,
  } = useAlertHelpers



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
        {timeConverter(previewAssetImages.filter(i => i.archived !== true)[0].date).date}
        {' '}
        {timeConverter(previewAssetImages.filter(i => i.archived !== true)[0].date).time}
      </Text>
      {previewAssetImages.filter(i => i.archived !== true).map((image, idx) => {
        return (
          <>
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
              {dirs.find((dir) => dir.value === image.dir).label}
            </Text>
          </>
        );
      })}
    </>
  );
};

export default PreviewImages;
