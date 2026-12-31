import CrudRepository from './repository';
import db from '../models/index.cjs';

class BookingRepository extends CrudRepository{
    constructor(){
        super(db.Booking);
    }
}

export default BookingRepository;