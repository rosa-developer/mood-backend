"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const moods_controller_1 = require("./moods.controller");
describe('MoodsController', () => {
    let controller;
    beforeEach(async () => {
        const module = await testing_1.Test.createTestingModule({
            controllers: [moods_controller_1.MoodsController],
        }).compile();
        controller = module.get(moods_controller_1.MoodsController);
    });
    it('should be defined', () => {
        expect(controller).toBeDefined();
    });
});
