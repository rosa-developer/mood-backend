import { AppService } from './app.service';
export declare class MoodsController {
    private readonly appService;
    constructor(appService: AppService);
    getAll(): string[];
    getHello(): string;
}
