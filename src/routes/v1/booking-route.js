import controllers from '../../controllers/index.js';

const {bookingController}= controllers;
import express from 'express';
const router= express.Router();
 
router.post('/',bookingController.createBookingController);

export default router;