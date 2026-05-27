# AWS S3 File Storage

A full-stack cloud file storage application that allows users to upload, view, and delete files stored in AWS S3.

## Features

- Upload files directly to AWS S3
- View and list all uploaded files
- Delete files from the bucket
- Secure file sharing via pre-signed URLs (time-limited access without exposing bucket)
- IAM-based access control

## Tech Stack

- **Frontend:** React
- **Backend:** Node.js, Express
- **Cloud:** AWS S3, AWS SDK, IAM

## Architecture

The Express backend handles all S3 operations server-side using IAM credentials. The React frontend communicates with the backend via REST API. Pre-signed URLs are generated server-side to allow secure, temporary file access.

## Setup

```bash
# Clone the repo
git clone https://github.com/dnshariff/aws-s3-file-storage.git

# Install backend dependencies
cd server && npm install

# Install frontend dependencies
cd ../client && npm install
```

Configure your `.env`:

AWS_ACCESS_KEY_ID=your_key

AWS_SECRET_ACCESS_KEY=your_secret

AWS_REGION=us-east-1

S3_BUCKET_NAME=your_bucket
