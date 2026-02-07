const AWS = require('aws-sdk');
const sharp = require('sharp');

// Initialize AWS clients
const s3 = new AWS.S3();
const sns = new AWS.SNS();

// Define the S3 buckets and SNS topic
const bucket_1 = 'image-non-sized-1'; // your-source-bucket
const bucket_2 = 'image-sized-1'; // your-destination-bucket
const sns_topic_arn = 'arn:aws:sns:ap-south-1:804937851364:image-resizing-topic'; // your-sns-topic

exports.handler = async (event, context) => {
    try {
        if (event.Records) {
            // Handle S3 batch event
            for (const record of event.Records) {
                await handleS3Record(record);
            }
        } else {
            // Handle single S3 event
            await handleS3Record(event);
        }
        
        return {
            statusCode: 200,
            body: JSON.stringify('Image processing completed successfully')
        };
    } catch (error) {
        console.error('Error processing image:', error);
        throw error;
    }
};

async function handleS3Record(record) {
    // Ensure the event record structure is correct
    if (record.s3 && 
        record.s3.bucket && 
        record.s3.bucket.name && 
        record.s3.object && 
        record.s3.object.key) {
        
        // Get the bucket name and object key from the S3 event record
        const sourceBucket = record.s3.bucket.name;
        const objectKey = decodeURIComponent(record.s3.object.key.replace(/\+/g, ' '));
        
        console.log(`Processing image: ${objectKey} from bucket: ${sourceBucket}`);
        
        // Download the file from S3 bucket_1
        const params = {
            Bucket: sourceBucket,
            Key: objectKey
        };
        
        const response = await s3.getObject(params).promise();
        const contentType = response.ContentType;
        const imageData = response.Body;
        
        // Resize and compress the image
        const resizedImage = await resizeAndCompressImage(imageData);
        
        // Upload the resized and compressed image to S3 bucket_2
        const destinationKey = `resized/${objectKey}`;
        const uploadParams = {
            Bucket: bucket_2,
            Key: destinationKey,
            Body: resizedImage,
            ContentType: contentType
        };
        
        await s3.putObject(uploadParams).promise();
        console.log(`Image uploaded to: ${bucket_2}/${destinationKey}`);
        
        // Send a notification to the SNS topic
        const message = `Image ${objectKey} has been resized and uploaded to ${bucket_2}`;
        const snsParams = {
            TopicArn: sns_topic_arn,
            Message: message,
            Subject: 'Image Resizing Notification'
        };
        
        await sns.publish(snsParams).promise();
        console.log('SNS notification sent successfully');
        
        console.log(`Successfully processed ${objectKey}`);
    } else {
        // Log an error message if the event record structure is unexpected
        console.error('Error: Invalid S3 event record structure');
        throw new Error('Invalid S3 event record structure');
    }
}

async function resizeAndCompressImage(imageData, quality = 75) {
    try {
        // Use sharp to compress the image
        // Sharp automatically handles multiple image formats
        const resizedImage = await sharp(imageData)
            .jpeg({ quality: quality }) // Compress with specified quality
            .toBuffer();
        
        return resizedImage;
    } catch (error) {
        console.error('Error resizing image:', error);
        throw error;
    }
}