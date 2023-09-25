import React, { useState } from 'react';
import Button from 'button';

const FileUpload = (props) => {
  const { text, handler } = props;
  const [fileName, setFileName] = useState('Choose File');
  const hiddenFileInput = React.useRef(null);
  const handleClick = (e) => {
    hiddenFileInput.current.click();
  };
  const handleChange = (e) => {
    handler(e)
    if (e.target.files.length > 1) {
      setFileName(`${e.target.files.length} Files`)
    } else {
      const name =
        e.target.files[0].name.length >= 15
          ? `${e.target.files[0].name.slice(0, 11)}...`
          : e.target.files[0].name;
      setFileName(name);
    }
  };
  return (
    <div className="file-input">
      <Button
        customClass="file-input-button"
        text={text}
        fill="#8BD2FC"
        handler={() => handleClick()}
      />
      <div className="file-name">{fileName}</div>
      <input
        onChange={(e) => handleChange(e)}
        type="file"
        ref={hiddenFileInput}
        style={{ display: 'none' }}
        multiple
      />
    </div>
  );
};

export default FileUpload;
