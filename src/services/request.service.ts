import {Request} from "../../../p01_database_lib";
import {Op} from "../../../p01_database_lib";
import {IRequest} from "marketing-request-database-lib";

class RequestService {
    public save(request: IRequest) {
        return new Promise((resolve, reject) => {
            try {
                // @ts-ignore
                const result = Request.create(request);
                resolve(result);
            } catch (e) {
                reject(e);
            }
        })
    }

    public search(userId: any): Promise<Request[]> {
        return new Promise(async (resolve, reject) => {
            try {
                console.log(`Reporting Requests for ${userId}`);
                const result = await Request.findAll({
                    //attributes: ['id', 'uuid', 'customer_id'],
                    include: [
                        {association: 'Customer', include:[{association: 'Role'}]},
                    ],
                    where: {
                        ...userId && {
                            customer_id: userId
                        }
                    }
                });
                resolve(result);
            } catch (e) {
                console.error(e);
                reject(e);
            }
        })
    }
}

const requestService = new RequestService();
export default requestService;