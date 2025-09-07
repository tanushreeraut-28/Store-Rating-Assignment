const { Module } = require('@nestjs/common');
const { TypeOrmModule } = require('@nestjs/typeorm');
const User = require('./user.entity');
const { UsersService } = require('./users.service');
const { UsersController } = require('./users.controller');

@Module({
  imports: [TypeOrmModule.forFeature([User])],
  providers: [UsersService],
  controllers: [UsersController],
  exports: [UsersService],
})
class UsersModule {}

module.exports = { UsersModule };
