import AWS from 'aws-sdk';


const REACT_APP_ECOSCAN_REGION="us-east-1"
const REACT_APP_ECOSCAN_BUCKET="ecoscantests"
const REACT_APP_ECOSNAP_REGION="us-west-1"
const REACT_APP_ACCESS_KEY_ID="AKIAR7SMBABKXYI76AEN"
const REACT_APP_SECRET_ACCESS_KEY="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"

AWS.config.update({
    accessKeyId: REACT_APP_ACCESS_KEY_ID,
    secretAccessKey: REACT_APP_SECRET_ACCESS_KEY,
});

export const deleteFromAWS = async (bucket, region, projectID, subProjectID) => {
    AWS.config.update({ region: region });
    const s3 = new AWS.S3({ apiVersion: '2006-03-01' });
    let bucketParams = {
        Bucket: bucket,
        Prefix: `/${projectID}/${subProjectID}`,
    };
    const deleteParams = {
        Bucket: bucket,
        Delete: { Objects: [] },
    };
    s3.listObjects(bucketParams, function (err, listedObjects) {
        listedObjects.Contents.forEach(({ Key }) => {
            deleteParams.Delete.Objects.push({ Key });
        });

        s3.deleteObjects(deleteParams, function (err, data) {
            if (err) console.log(err, err.stack); // an error occurred
            else console.log(data); // successful response
        });
    });
}

const createPaths = (bucketName, pathString, projectID, aaID) => {
    AWS.config.update({ region: REACT_APP_ECOSCAN_REGION });
    const path = `${projectID}/${aaID}/${pathString}`;
    const objectParams = { Bucket: bucketName, Key: path };
    const uploadPromise = new AWS.S3({ apiVersion: '2006-03-01' })
        .putObject(objectParams)
        .on('httpUploadProgress', function (progresss) {})
        .promise();

    uploadPromise.then(function (data) {
        console.log('Successfully created path ' + path);
    });
};

export const editProfilePicture = async (userEmail, file) => {
    AWS.config.update({ region: REACT_APP_ECOSPHERE_REGION });
    const params = {
      Body: file,
      Bucket: REACT_APP_ECOSPHERE_BUCKET,
      Key: `${userEmail}/profile/${file.name}`
    };
    const upload = new AWS.S3({apiVersion: "2006-03-01"}).putObject(params)
    .on('httpUploadProgress', (evt) => {
      console.log(Math.round((evt.loaded / evt.total) * 100))
    })
    .promise()
    await upload
}
  
export const createPredefinedPathsOnAWs = (projectID, aaID) => {
    const bucketName = REACT_APP_ECOSCAN_BUCKET;
    createPaths(bucketName, 'jpgTiles/', projectID, aaID);
    createPaths(bucketName, 'json/', projectID, aaID);
    createPaths(bucketName, 'kmz/', projectID, aaID);
    createPaths(bucketName, 'stitchedimage/', projectID, aaID);
    createPaths(bucketName, 'attr0Images/', projectID, aaID);
  };


