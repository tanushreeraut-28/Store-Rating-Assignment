const { RatingsService } = require('./ratings.service');
const { JwtAuthGuard } = require('../auth/jwt-auth.guard');
const { Controller, Post, Get, UseGuards } = require('@nestjs/common');

class RatingsController {
  constructor(ratingsService) {
    this.ratingsService = ratingsService;
  }

  async submit(body) {
    return this.ratingsService.submitRating(body);
  }

  async getForStore(id) {
    return this.ratingsService.getRatingsForStore(id);
  }
}

// Apply decorators manually
Reflect.decorate([Controller('ratings')], RatingsController);

Reflect.decorate([
  Post(),
  UseGuards(JwtAuthGuard)
], RatingsController.prototype, "submit", Object.getOwnPropertyDescriptor(RatingsController.prototype, "submit"));

Reflect.decorate([
  Get('store/:id'),
  UseGuards(JwtAuthGuard)
], RatingsController.prototype, "getForStore", Object.getOwnPropertyDescriptor(RatingsController.prototype, "getForStore"));

module.exports = { RatingsController };
