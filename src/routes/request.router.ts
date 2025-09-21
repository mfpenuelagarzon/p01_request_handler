import express from "express";
import requestController from "../controllers/request.controller";
const requestRouter = express.Router();

requestRouter.post('', requestController.save);
requestRouter.put('', requestController.update);
requestRouter.get('', requestController.query);

export default requestRouter;
