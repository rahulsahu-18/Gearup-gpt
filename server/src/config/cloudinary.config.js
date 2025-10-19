import { v2 as cloudinary } from 'cloudinary';
import { configObj } from './config.js';

    cloudinary.config({ 
        cloud_name: configObj.cloud_name,
        api_key: configObj.api_key,
        api_secret: configObj.api_secret
    });
    export default cloudinary;