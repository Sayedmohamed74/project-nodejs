const express = require('express');
const httpStatusText = require('../utils/httpStatusText');
const jwt = require('jsonwebtoken');


const verifyToken = (req, res, next) => {


    const authHeader = req.headers['authorization'] || req.headers['Authorization'];
    if (!authHeader) {
        return res.status(401).json({ status: httpStatusText.FAIL, message: 'No token provided' });
    }

    const token = authHeader.split(' ')[1];
    try {
        const decoded = jwt.verify(token, '1234');
        req.user = decoded;
        next();
    }
    catch (err) {
        return res.status(403).json({ status: httpStatusText.FAIL, message: 'Invalid or expired token' });
    }
}
module.exports = verifyToken;