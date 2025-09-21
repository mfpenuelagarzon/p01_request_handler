import {Request, Response} from 'express';
import {getCurrentDate} from "../utils/utilities";
import {DATE_TIME_FORMAT} from "../utils/constants";
import requestService from "../services/request.service";
import {IRequest} from "marketing-request-database-lib";

class RequestController {
    public async save(req: Request, res: Response) {
        try {
            const request: IRequest = req.body;
            request.created_at = new Date(getCurrentDate(DATE_TIME_FORMAT));
            request.updated_at = new Date(getCurrentDate(DATE_TIME_FORMAT));
            const result = await requestService.save(request);
            return res.status(200).json({
                message: 'ok',
                body: result
            });
        } catch (e) {
            return res.status(409).json(e);
        }
    }

    public async update(req: Request, res: Response) {
        try {
            const request: IRequest = req.body;
            if (!request.id) {
                throw new Error('id is required');
            }
            request.updated_at = new Date(getCurrentDate(DATE_TIME_FORMAT));
            const result = await requestService.save(request);
            return res.status(200).json({
                message: 'ok',
                body: result
            });
        } catch (e) {
            return res.status(409).json(e);
        }
    }

    public async query(req: Request, res: Response) {
        try {
            const {userId} = req.query;

            const result = await requestService.search(userId);
            return res.status(200).json({
                message: 'ok',
                body: result
            });
        } catch (e) {
            return res.status(409).json(e);
        }
    }
}

const requestController = new RequestController();
export default requestController;