"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const moods_service_1 = require("./moods.service");
describe('MoodsService', () => {
    let service;
    beforeEach(async () => {
        const module = await testing_1.Test.createTestingModule({
            providers: [moods_service_1.MoodsService],
        }).compile();
        service = module.get(moods_service_1.MoodsService);
    });
    it('should be defined', () => {
        expect(service).toBeDefined();
    });
});
