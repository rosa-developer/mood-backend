export declare class MoodsService {
    private moods;
    getAll(): string[];
    create(mood: string): {
        message: string;
        mood: string;
    };
}
