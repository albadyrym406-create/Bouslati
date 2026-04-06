// Netlify Function - Express Server
const serverless = require('serverless-http');
const app = require('../../backend/server');

// Export the Express app for Netlify Functions
module.exports.handler = serverless(app);