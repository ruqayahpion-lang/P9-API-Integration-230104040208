const NodeCache = require('node-cache');
const cache = new NodeCache({ stdTTL: 60, checkperiod: 120 }); // Cache with 1 minute TTL

module.exports = cache;