const { Injectable } = require('@nestjs/common');
const { InjectRepository } = require('@nestjs/typeorm');

class RatingsService {
  constructor(ratingRepo, storesService) {
    this.ratingRepo = ratingRepo;
    this.storesService = storesService;
  }

  async submitRating({ user_id, store_id, rating, comment }) {
    let existing = await this.ratingRepo.findOne({ where: { user_id, store_id } });

    if (existing) {
      existing.rating = rating;
      existing.comment = comment;
      await this.ratingRepo.save(existing);
    } else {
      const r = this.ratingRepo.create({ user_id, store_id, rating, comment });
      await this.ratingRepo.save(r);
    }

    const all = await this.ratingRepo.find({ where: { store_id } });
    const avg = all.reduce((s, x) => s + x.rating, 0) / (all.length || 1);

    await this.storesService.updateRating(store_id, avg, all.length);

    return { average: avg, count: all.length };
  }

  async getRatingsForStore(store_id) {
    return this.ratingRepo.find({ where: { store_id } });
  }
}

Reflect.decorate([Injectable()], RatingsService);
Reflect.decorate([InjectRepository('Rating')], RatingsService, 0);

module.exports = { RatingsService };
