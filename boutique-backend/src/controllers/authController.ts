import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { Request, Response } from "express";
import User, { IUser } from "../models/User";
import asyncHandler from "../utils/asyncHandler";

interface AuthRequestBody {
  name?: string;
  email?: string;
  password?: string;
}

const createToken = (user: IUser): string =>
  jwt.sign(
    {
      id: user._id.toString(),
      role: user.role,
    },
    process.env.JWT_SECRET || "dev-secret",
    { expiresIn: "7d" },
  );

const formatUser = (user: IUser) => ({
  id: user._id.toString(),
  name: user.name,
  email: user.email,
  role: user.role,
});

const signup = asyncHandler(async (req: Request<object, object, AuthRequestBody>, res: Response) => {
  const name = req.body.name?.trim() || "Admin";
  const email = req.body.email?.trim().toLowerCase();
  const password = req.body.password;

  if (!email || !password) {
    res.status(400);
    throw new Error("Email and password are required");
  }

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    res.status(409);
    throw new Error("User already exists");
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await User.create({
    name,
    email,
    password: hashedPassword,
    role: "admin",
  });

  res.status(201).json({
    message: "User created",
    user: formatUser(user),
    token: createToken(user),
  });
});

const login = asyncHandler(async (req: Request<object, object, AuthRequestBody>, res: Response) => {
  const email = req.body.email?.trim().toLowerCase();
  const password = req.body.password;

  if (!email || !password) {
    res.status(400);
    throw new Error("Email and password are required");
  }

  const user = await User.findOne({ email }).select("+password");
  const isValidPassword = user ? await bcrypt.compare(password, user.password) : false;

  if (!user || !isValidPassword) {
    res.status(401);
    throw new Error("Invalid email or password");
  }

  res.json({
    message: "Login successful",
    user: formatUser(user),
    token: createToken(user),
  });
});

export { login, signup };
