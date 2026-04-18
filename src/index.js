// src/index.js
const { S3Client, PutObjectCommand } = require('@aws-sdk/client-s3');

const client = new S3Client({ region: process.env.AWS_REGION || 'us-east-1' });

async function uploadRecord() {
  const payload = {
    timestamp: new Date().toISOString(),
    message: 'Deployed successfully',
    environment: process.env.DEPLOY_ENV || 'unknown',
  };

  const command = new PutObjectCommand({
    Bucket: process.env.S3_BUCKET_NAME,
    Key: `records/${Date.now()}.json`,
    Body: JSON.stringify(payload, null, 2),
    ContentType: 'application/json',
  });

  await client.send(command);
  console.log('Uploaded:', payload);
}

uploadRecord().catch(console.error);
