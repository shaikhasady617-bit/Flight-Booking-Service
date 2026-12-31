import AppError from '../utils/app-error.js';
import {StatusCodes} from 'http-status-codes';
import repositories from '../repositories/index.js';
const {BookingRepository}= repositories;


export async function createBooking(data){
    try{
        const booking= await BookingRepository.create(data);
        return booking;
    }catch(error){
        if(error.name==='SequelizeValidationError'){
            let explanation=[];
            error.errors.forEach((err)=>{
                explanation.push(err.message);
            });
            throw new AppError(explanation, StatusCodes.BAD_REQUEST);
        }
        throw new AppError('Invalid data type passed for creating a booking', StatusCodes.BAD_REQUEST);
    }
}

export async function getBookings(){
    try{
        const bookings=await BookingRepository.getAll();
        return bookings;
    }catch(error){
        throw new AppError('Cannot fetch data of bookings', StatusCodes.INTERNAL_SERVER_ERROR);
    }
}
