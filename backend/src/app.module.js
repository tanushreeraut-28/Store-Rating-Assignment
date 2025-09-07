const { Module } = require('@nestjs/common');
const { TypeOrmModule } = require('@nestjs/typeorm');

const { AuthModule } = require('./auth/auth.module');
const { UsersModule } = require('./users/users.module');
const { StoresModule } = require('./stores/stores.module');
const { RatingsModule } = require('./ratings/ratings.module');

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres_user',
      password: 'postgres_password',
      database: 'store_rating',
      entities: [__dirname + '/**/*.entity.js'],
      synchronize: true,
    }),
    AuthModule,
    UsersModule,
    StoresModule,
    RatingsModule,
  ],
})
class AppModule {}
module.exports = { AppModule };
