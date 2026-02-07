# Automated Image Resizing and Transfer System Using AWS Services (Node.js)

## Project Description:
This project focuses on building an automated system for image processing and management within the AWS ecosystem. The goal is to streamline the handling of images by automatically resizing them and transferring them to a designated storage location while keeping stakeholders informed through notifications. Key AWS services, such as Lambda, S3, and SNS, are used to orchestrate this workflow.

**This is the Node.js implementation** of the image resizing system, using Sharp library for high-performance image processing.

## Key Features:
1. Image processing automation: Automatically resize and optimize images upon upload.
2. Secure storage: Store processed images in a secure and reliable S3 bucket.
3. Real-time notifications: Receive immediate updates about image processing via SNS.
4. Scalable architecture: Design for scalability to handle image processing demands.
5. Cost-efficient solution: Leverage AWS serverless technologies to minimize operational costs.
6. High-performance processing: Uses Sharp library for fast and efficient image processing.


## Technology Stack:
- **Runtime**: Node.js 18.x or later
- **Image Processing**: Sharp library
- **AWS Services**: Lambda, S3, SNS
- **Package Manager**: npm

## Prerequisites:
- AWS Account
- Basic knowledge of AWS Services (S3, Lambda, SNS)
- Node.js and npm installed locally (for development)
- AWS CLI configured (optional, for deployment)

## Project Structure:
```
image-resizing-nodejs/
├── index.js           # Main Lambda function code
├── package.json       # Node.js dependencies
├── README.md          # This file
└── deployment/        # Deployment scripts (optional)
```

## Steps :

### Step 1: Creating Source and Destination S3 Buckets

1. Navigate to the S3 Console.
2. Follow the Outlined Steps below.



![i2](https://github.com/itz-mathesh/image-resizing-using-s3-lambda-and-sns/assets/144098846/038c999c-e926-4613-9a23-2d5593c8fd95)

![i3](https://github.com/itz-mathesh/image-resizing-using-s3-lambda-and-sns/assets/144098846/5cc0025f-29ac-40bd-8ee3-619271aaba58)

3. Create the destination bucket using the same steps and name it with a unique name.

![i4](https://github.com/itz-mathesh/image-resizing-using-s3-lambda-and-sns/assets/144098846/2b98cf18-6e99-4154-81d9-c3ca5e864938)

4. As you can see above, I created two buckets - one is Source bucket and another one is Destination bucket.

**Recommended Bucket Names:**
- Source Bucket: `image-non-sized-1` (or your unique name)
- Destination Bucket: `image-sized-1` (or your unique name)

### Step 2: Creating the SNS Notification

1. Navigate to the SNS console.
2. Follow the Outlined Steps below.

![i5](https://github.com/itz-mathesh/image-resizing-using-s3-lambda-and-sns/assets/144098846/50ae0833-cc4a-4cdd-9d03-2554cf981104)

![i6](https://github.com/itz-mathesh/image-resizing-using-s3-lambda-and-sns/assets/144098846/bd101082-a68f-4f12-8131-412766a0835a)

![i7](https://github.com/itz-mathesh/image-resizing-using-s3-lambda-and-sns/assets/144098846/12321adb-93ea-4715-9416-9ad0c3dd7ca3)

![i8](https://github.com/itz-mathesh/image-resizing-using-s3-lambda-and-sns/assets/144098846/50d699f3-6501-418e-8303-9f4f113325ef)

![i9](https://github.com/itz-mathesh/image-resizing-using-s3-lambda-and-sns/assets/144098846/96b45ba6-822d-4961-b5d1-e70fab104ac6)

![i10](https://github.com/itz-mathesh/image-resizing-using-s3-lambda-and-sns/assets/144098846/9da24906-1523-4158-8c9c-0a3c23902dbc)

3. Scroll down and Click "Create subscription"
4. After this, you will receive an email for Subscription Confirmation and you have to confirm that.
5. You can use any other protocols also like SQS, HTTP, SMS etc.

![i11](https://github.com/itz-mathesh/image-resizing-using-s3-lambda-and-sns/assets/144098846/39c7c7d2-e9c0-41e7-b3e9-54802bf871d5)

![i12](https://github.com/itz-mathesh/image-resizing-using-s3-lambda-and-sns/assets/144098846/3bb970d6-b6de-4d45-a7d7-8738987d32b7)

![i3](https://github.com/itz-mathesh/image-resizing-using-s3-lambda-and-sns/assets/144098846/00b10697-1827-4304-b130-a4856e780570)

**Important:** Copy the SNS Topic ARN - you'll need it in the Lambda function code.

### Step 3: Creating the Lambda Function

1. Navigate to the Lambda Console.
2. Follow the Outlined steps below.

![i14](https://github.com/itz-mathesh/image-resizing-using-s3-lambda-and-sns/assets/144098846/c90eaf3b-2a38-46dc-80f2-a097febf0e95)

![i15](https://github.com/itz-mathesh/image-resizing-using-s3-lambda-and-sns/assets/144098846/1eeca065-8dbd-41d4-953d-59cec42c87bc)

**Important Settings:**
- **Runtime**: Node.js 18.x (or latest available)
- **Architecture**: x86_64 (recommended for Sharp compatibility)
- **Function Name**: `image-resizing-function` (or your preferred name)

3. Now replace the default code with the `index.js` file content provided in this repository and deploy the changes. Don't test the code now - we have to do some more actions before testing.

4. **Update Configuration Settings:**
   - Go to "Configuration" > "General configuration"
   - Set **Memory**: 512 MB (minimum recommended, increase for larger images)
   - Set **Timeout**: 30 seconds (or more for large images)
   - Click "Save"

### Step 4: Configure IAM Permissions

After that, we have to give some permissions for our Lambda Function to perform the resizing process. Navigate to the IAM Console and follow the below steps.

![i16](https://github.com/itz-mathesh/image-resizing-using-s3-lambda-and-sns/assets/144098846/c49c69dc-7e60-4fd1-835c-4b1581e3122e)

![i17](https://github.com/itz-mathesh/image-resizing-using-s3-lambda-and-sns/assets/144098846/c983d5e0-e443-42c1-ab03-5bdea50434df)

![i18](https://github.com/itz-mathesh/image-resizing-using-s3-lambda-and-sns/assets/144098846/2eb8707d-bb9c-40e6-a4cb-3fb9688fe4b2)

![i19](https://github.com/itz-mathesh/image-resizing-using-s3-lambda-and-sns/assets/144098846/e7ab7943-e876-402c-b074-ad3b4873484e)

![i20](https://github.com/itz-mathesh/image-resizing-using-s3-lambda-and-sns/assets/144098846/70bc666a-cda0-4374-b01f-1c91e5082770)

![i21](https://github.com/itz-mathesh/image-resizing-using-s3-lambda-and-sns/assets/144098846/d0f40dad-c535-45c0-a19c-402aba93d555)

![i22](https://github.com/itz-mathesh/image-resizing-using-s3-lambda-and-sns/assets/144098846/11be7629-4cf2-4318-adbf-d01873a4655c)

**Required Permissions:**
The Lambda execution role needs the following policies:
- `AmazonS3ReadOnlyAccess` (for reading from source bucket)
- `AmazonS3FullAccess` (for writing to destination bucket) *OR* custom policy with `s3:PutObject` permission
- `AmazonSNSFullAccess` (for publishing notifications) *OR* custom policy with `sns:Publish` permission
- `AWSLambdaBasicExecutionRole` (for CloudWatch Logs)

### Step 5: Add Lambda Layer for Sharp (IMPORTANT for Node.js)

Now navigate to the Lambda Console and follow the steps below.

![i23](https://github.com/itz-mathesh/image-resizing-using-s3-lambda-and-sns/assets/144098846/17797c6b-109c-455d-ae15-d412b83182fe)

![i24](https://github.com/itz-mathesh/image-resizing-using-s3-lambda-and-sns/assets/144098846/fd489e94-5129-4bee-a682-ad24a2685233)

![i25](https://github.com/itz-mathesh/image-resizing-using-s3-lambda-and-sns/assets/144098846/69779aa0-34d3-4502-9f9e-4ac15331db99)

**Why do we need a Lambda Layer for Sharp?**

Sharp is a high-performance Node.js image processing library that has native dependencies. These native dependencies need to be compiled for the specific Lambda runtime environment. Instead of manually compiling and packaging Sharp, we use a pre-built Lambda Layer.

**Option 1: Use AWS Serverless Application Repository Layer**

1. Go to your Lambda function in the AWS Console
2. Scroll down to the "Layers" section
3. Click "Add a layer"
4. Select "AWS layers" or "Specify an ARN"
5. Use a Sharp layer compatible with your Node.js runtime and region

**Popular Sharp Layer ARNs by Region (Node.js 18.x):**

**US East (N. Virginia) - us-east-1:**
```
arn:aws:lambda:us-east-1:145266761615:layer:sharp:5
```

**US West (Oregon) - us-west-2:**
```
arn:aws:lambda:us-west-2:145266761615:layer:sharp:5
```

**Asia Pacific (Mumbai) - ap-south-1:**
```
arn:aws:lambda:ap-south-1:145266761615:layer:sharp:5
```

**Europe (Ireland) - eu-west-1:**
```
arn:aws:lambda:eu-west-1:145266761615:layer:sharp:5
```

### Step 8: Testing the Lambda Function

After completing all the actions above, now we can test our code.

![i49](https://github.com/itz-mathesh/image-resizing-using-s3-lambda-and-sns/assets/144098846/fa884cf6-e858-44c4-ac03-fa4b4c0de763)

![i50](https://github.com/itz-mathesh/image-resizing-using-s3-lambda-and-sns/assets/144098846/9f13561b-3839-495e-bf69-9ac34605f3c9)

It will show some results like below. It runs successfully but may return an error because we still haven't uploaded images to S3 yet.

![i50 1](https://github.com/itz-mathesh/image-resizing-using-s3-lambda-and-sns/assets/144098846/d4d73c43-32aa-4ada-bed0-3aa30dd053e4)

### Step 9: Results

1. Navigate to the S3 Console.
2. Upload some images to the Source Bucket.

![i29](https://github.com/itz-mathesh/image-resizing-using-s3-lambda-and-sns/assets/144098846/43f39f6f-dc95-4df6-a7b2-7b4f7d631642)

![i30](https://github.com/itz-mathesh/image-resizing-using-s3-lambda-and-sns/assets/144098846/4deb12e5-3597-4ebc-bf28-3b235b058969)

![i31](https://github.com/itz-mathesh/image-resizing-using-s3-lambda-and-sns/assets/144098846/bc0585bd-0e6d-47e3-891b-e5dd3be0da2b)

![i32](https://github.com/itz-mathesh/image-resizing-using-s3-lambda-and-sns/assets/144098846/c9eb1a36-198e-4b90-be94-0c95c9d877c6)

![i33](https://github.com/itz-mathesh/image-resizing-using-s3-lambda-and-sns/assets/144098846/4e827762-b1f7-49d0-90ce-370ddaac014f)

![i34](https://github.com/itz-mathesh/image-resizing-using-s3-lambda-and-sns/assets/144098846/b5933c6c-91d8-4eac-8940-389dbd64d101)

![i35](https://github.com/itz-mathesh/image-resizing-using-s3-lambda-and-sns/assets/144098846/d7bdb74a-9d8f-4d02-b9ad-c1c5e463e75a)

### It Successfully resized the Image and sent the Notification!
