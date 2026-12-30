
const seat_types={
    ECONOMY: 'economy',
    PREMIUM_ECONOMY: 'premium-economy',
    BUSINESS: 'business',
    FIRST_CLASS: 'first-class'
}


const BookingStatus = {
    INITIATED: 'initiated',
    PENDING: 'pending',
    CONFIRMED: 'confirmed', 
    CANCELLED: 'cancelled',
    
}

export default {
    Booking:BookingStatus,
    SeatTypes:seat_types
};