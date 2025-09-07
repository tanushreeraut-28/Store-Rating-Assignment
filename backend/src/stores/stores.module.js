const { Module } = require('@nestjs/common');
const { TypeOrmModule } = require('@nestjs/typeorm');
const Store = require('./store.entity');
const { StoresService } = require('./stores.service');
const { StoresController } = require('./stores.controller');

@Module({
  imports: [TypeOrmModule.forFeature([Store])],
  providers: [StoresService],
  controllers: [StoresController],
  exports: [StoresService],
})
class StoresModule {}

module.exports = { StoresModule };
