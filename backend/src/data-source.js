import { DataSource } from "typeorm";
import { User } from "./users/user.entity.js";
import { Store } from "./stores/store.entity.js";
import { Rating } from "./ratings/rating.entity.js";

export const AppDataSource = new DataSource({
  type: "postgres",
  host: "localhost",
  port: 5432,
  username: "postgres",
  password: "postgrey",
  database: "store_rating",
  synchronize: true,
  entities: [User, Store, Rating],
});
