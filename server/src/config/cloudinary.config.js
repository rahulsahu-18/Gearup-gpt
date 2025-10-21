import { v2 as cloudinary } from 'cloudinary';
import { configObj } from './config.js';
// Basic sanity check for credentials
if (!configObj || !configObj.cloud_name || !configObj.api_key || !configObj.api_secret) {
    console.warn('Cloudinary config is missing one or more credentials. Check your environment variables.');
}

cloudinary.config({
    cloud_name: configObj.cloud_name,
    api_key: configObj.api_key,
    api_secret: configObj.api_secret,
});

export default cloudinary;