import request from "supertest";
import app from "../src/app";
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

describe("Auth API", () => {
  it("register -> login -> me", async () => {
    const email = "test123@example.com";
    await prisma.user.deleteMany({ where: { email } }).catch(() => {});
    const registerRes = await request(app).post("/api/auth/register").send({ name: "Test", email, password: "password123" });
    expect(registerRes.status).toBe(200);
    const loginRes = await request(app).post("/api/auth/login").send({ email, password: "password123" });
    expect(loginRes.status).toBe(200);
    const token = loginRes.body.accessToken;
    const meRes = await request(app).get("/api/auth/me").set("Authorization", `Bearer ${token}`);
    expect(meRes.status).toBe(200);
    expect(meRes.body.user.email).toBe(email);
  }, 20000);
});
