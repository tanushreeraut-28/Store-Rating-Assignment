const { AppDataSource } = require("./data-source")
const { User } = require("./users/user.entity");
const bcrypt = require("bcrypt");

async function seedAdmin() {
  await AppDataSource.initialize();

  const userRepo = AppDataSource.getRepository(User);

  const existingAdmin = await userRepo.findOne({ where: { role: "admin" } });
  if (existingAdmin) {
    console.log("Admin user already exists");
    process.exit(0);
  }

  const password_hash = await bcrypt.hash("Admin@123", 10); 
  const adminUser = userRepo.create({
    name: "System Administrator",
    email: "admin@store.com",
    password_hash,
    address: "Head Office",
    role: "admin",
  });

  await userRepo.save(adminUser);
  console.log("Admin user created successfully");
  process.exit(0);
}

seedAdmin().catch((err) => {
  console.error("Error seeding admin:", err);
  process.exit(1);
});
