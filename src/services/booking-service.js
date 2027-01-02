import AppError from '../utils/app-error.js';
import {StatusCodes} from 'http-status-codes';
import repositories from '../repositories/index.js';
import axios from 'axios';
import db from '../models/index.cjs';
const {BookingRepository}= repositories;


export async function createBooking(data){
    try{
        const result = await db.sequelize.transaction(async (t)=>{
            const flight= await axios.get(`http://localhost:3000/api/v1/flights/${data.flightId}`);
            console.log('Flight data:', flight.data);
        })
        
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
