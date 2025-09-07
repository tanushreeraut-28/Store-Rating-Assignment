import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import { AppDataSource } from "./data-source.js";
import { UsersService } from "./users/users.service.js";
import { UsersController } from "./users/users.controller.js"; // This should already be correct from a previous step
import { AuthService } from "./auth/auth.service.js";
import { AuthController } from "./auth/auth.controller.js";
import { StoresService } from "./stores/stores.service.js";
import { StoresController } from "./stores/stores.controller.js";
import jwt from 'jsonwebtoken';

async function bootstrap() {
  // init DB connection
  await AppDataSource.initialize();

  const app = express();
  app.use(cors());
  app.use(bodyParser.json());

  // init services/controllers
  const userRepo = AppDataSource.getRepository("User");
  const usersService = new UsersService(userRepo);
  const usersController = new UsersController(usersService);

  // We'll use the standard jsonwebtoken library directly
  const jwtService = {
    sign: (payload) => jwt.sign(payload, process.env.JWT_SECRET || 'secret', { expiresIn: '24h' }),
    verify: (token) => jwt.verify(token, process.env.JWT_SECRET || 'secret'),
  };
  const authService = new AuthService(usersService, jwtService);
  const authController = new AuthController(authService);

  // init stores services/controllers
  const storeRepo = AppDataSource.getRepository("Store");
  const storesService = new StoresService(storeRepo, usersService);
  const storesController = new StoresController(storesService);

  // routes
  app.get("/users", async (req, res) => {
    res.json(await usersController.getAllUsers());
  });

  app.get("/users/:id", async (req, res) => {
    res.json(await usersController.getUser(req.params.id));
  });

  // auth routes
  app.post("/auth/register", async (req, res) => {
    try {
      const { access_token, user } = await authController.signup(req.body);
      res.json({ token: access_token, role: user.role, id: user.user_id });
    } catch (e) {
      res.status(e.status || 400).json({ message: e.message || "Registration failed" });
    }
  });

  app.post("/auth/login", async (req, res) => {
    try {
      const { access_token, user } = await authController.login(req.body);
      res.json({ token: access_token, role: user.role, id: user.user_id });
    } catch (e) {
      res.status(e.status || 401).json({ message: e.message || "Login failed" });
    }
  });

  // store routes
  app.get("/stores", async (req, res) => {
    res.json(await storesController.findAll());
  });

  app.listen(3000, () => {
    console.log("Server listening on http://localhost:3000");
  });
}

bootstrap();
