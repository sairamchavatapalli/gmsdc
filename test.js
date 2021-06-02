const AWS = require('aws-sdk');

const SESConfig = {
  apiVersion: "2010-12-01",
  accessKeyId: process.env.AWS_ACCESS_KEY,
  accessSecretKey: process.env.AWS_SECRET_KEY,
  region: "us-east-1"
}
AWS.config.update(SESConfig);

const csv = require('csvtojson');
const S3 = new AWS.S3();
const params = {
  Bucket: 'gmsdc',
  Key: 'test.csv'
};

async function JSONFile() {
  const stream = S3.getObject(params).createReadStream();
  const json = await csv().fromStream(stream);
  console.log("JSON FILE: " + JSON.stringify(json));
  //return json;
};

JSONFile()