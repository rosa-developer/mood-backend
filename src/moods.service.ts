import { Injectable } from '@nestjs/common';

@Injectable()
export class MoodsService {
  private moods: string[] = []; // Example in-memory storage

  getAll() {
    return this.moods; // Return all moods
  }

  create(mood: string) {
    this.moods.push(mood); // Add a new mood
    return { message: 'Mood created successfully', mood };
  }
}