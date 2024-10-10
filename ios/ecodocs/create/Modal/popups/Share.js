import Picker from '../../../../universalComponents/Picker';

const Share = ({useModalHelpers}) => {
  const {
    setShowShareTemplate,
    shared, setShared,
    sharedWith,



    handleShare,
  } = useModalHelpers

  return (
    <Picker 
      selected={shared}
      set={handleShare}
      items={sharedWith}
      toggler={setShowShareTemplate}
      name='Share with...'
    />
  )
}

export default Share