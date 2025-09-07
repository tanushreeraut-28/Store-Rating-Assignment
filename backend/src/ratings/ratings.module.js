const { Module } = require('@nestjs/common');
const { TypeOrmModule } = require('@nestjs/typeorm');
const Rating = require('./rating.entity');
const { RatingsService } = require('./ratings.service');
const { RatingsController } = require('./ratings.controller');

@Module({
  imports: [TypeOrmModule.forFeature([Rating])],
  providers: [RatingsService],
  controllers: [RatingsController],
  exports: [RatingsService],
})
class RatingsModule {}

module.exports = { RatingsModule };
