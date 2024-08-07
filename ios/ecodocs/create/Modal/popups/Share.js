import Picker from '../../../../universalComponents/Picker';

const Share = ({useModalHelpers}) => {
  const {
    setShowShareTemplate,
    shared, setShared,
    sharedWith,
  } = useModalHelpers

  return (
    <Picker 
      selected={shared}
      set={setShared}
      items={sharedWith}
      toggler={setShowShareTemplate}
      name='Share with...'
    />
  )
}

export default Share