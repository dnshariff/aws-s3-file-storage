const express = require('express');
const AWS = require('aws-sdk');
const multer = require('multer');
const multerS3 = require('multer-s3');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

AWS.config.update({
  accessKeyId: process.env.AWS_ACCESS_KEY_ID,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  region: process.env.AWS_REGION
});

const s3 = new AWS.S3();

const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/gif', 'application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
const MAX_SIZE = 10 * 1024 * 1024; // 10MB

const upload = multer({
  storage: multerS3({
    s3,
    bucket: process.env.S3_BUCKET_NAME,
    key: (req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`)
  }),
  limits: { fileSize: MAX_SIZE },
  fileFilter: (req, file, cb) => {
    if (ALLOWED_TYPES.includes(file.mimetype)) cb(null, true);
    else cb(new Error('Invalid file type'), false);
  }
});

// Upload
app.post('/upload', upload.single('file'), (req, res) => {
  res.json({ message: 'File uploaded', file: req.file });
});

// List files
app.get('/files', async (req, res) => {
  const data = await s3.listObjectsV2({ Bucket: process.env.S3_BUCKET_NAME }).promise();
  res.json(data.Contents);
});

// Delete file
app.delete('/files/:key', async (req, res) => {
  await s3.deleteObject({ Bucket: process.env.S3_BUCKET_NAME, Key: req.params.key }).promise();
  res.json({ message: 'File deleted' });
});

// Pre-signed URL
app.get('/files/:key/url', async (req, res) => {
  const url = s3.getSignedUrl('getObject', {
    Bucket: process.env.S3_BUCKET_NAME,
    Key: req.params.key,
    Expires: 300
  });
  res.json({ url });
});

app.listen(process.env.PORT, () => console.log(`Server running on port ${process.env.PORT}`));