import { MoodsService } from './moods.service';
export declare class MoodsController {
    private moodsService;
    constructor(moodsService: MoodsService);
    getAll(): string[];
    create(mood: string): {
        message: string;
        mood: string;
    };
}
