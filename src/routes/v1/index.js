
import express from "express";
import infoContModule from "../../controllers/index.js";
import bookingRoute from "./booking-route.js";
const router = express.Router();

router.use("/booking", bookingRoute);
router.get("/info", infoContModule.infoController);


export default router;