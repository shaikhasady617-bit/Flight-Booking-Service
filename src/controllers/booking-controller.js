import Service from '../services/index.js';
import AppError from '../utils/app-error.js';
import {StatusCodes} from 'http-status-codes';
import Response from '../utils/common/index.js';
const {ErrorResponse,SuccessResponse}= Response;

const {createBooking}= Service;




async function createBookingController(req,res){
    try{
        const booking= await createBooking({
            flightId: req.body.flightId,
        });
        
        SuccessResponse.data= booking;
        SuccessResponse.message= 'Successfully created a booking';
        return res.status(StatusCodes.CREATED).json(SuccessResponse); 

    }catch(error){
        ErrorResponse.error= error;
        return res.status(error.statusCode).json(ErrorResponse);
    }
}


export  {
    createBookingController
}