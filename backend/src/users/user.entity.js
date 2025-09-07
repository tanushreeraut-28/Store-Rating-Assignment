import { EntitySchema } from "typeorm";

export const User = new EntitySchema({
  name: "User",
  tableName: "users",
  columns: {
    user_id: { type: Number, primary: true, generated: true },
    name: { type: String, length: 60 },
    email: { type: String, unique: true },
    password_hash: { type: String },
    address: { type: String, nullable: true, length: 400 },
    role: { type: String, default: "normal_user" },
    created_at: { type: "timestamp", createDate: true },
    updated_at: { type: "timestamp", updateDate: true },
  },
  relations: {
    ratings: {
      type: "one-to-many",
      target: "Rating",
      inverseSide: "user",
    },
    ownedStores: {
      type: "one-to-many",
      target: "Store",
      inverseSide: "owner",
    },
  },
});
