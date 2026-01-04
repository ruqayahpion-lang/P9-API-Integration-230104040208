module.exports = (err, req, res, next) => {
    const status = err.status || err.response?.status || 500;
    const detail = err.message || err.response?.data || err.message || 'Unknown Error';
    res.status(status).json({message: 'Error', detail});
};