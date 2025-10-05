import { PrismaClient } from "@prisma/client";
import { prisma } from "../../database/prisma-adapter";
import { ICreateUserDTO, IUpdateUserDTO } from "./user-types";

export class UserService {
  constructor(private prisma: PrismaClient) {}

  async getUsers() {
    return await this.prisma.user.findMany();
  }

  async getUserById(id: string) {
    return await this.prisma.user.findUnique({
      where: { id },
    });
  }

  async createUser({
    first_name,
    last_name,
    email,
    avatar_url,
  }: ICreateUserDTO) {
    return await this.prisma.user.create({
      data: { first_name, last_name, email, avatar_url },
    });
  }

  async updateUser({
    id,
    first_name,
    last_name,
    email,
    avatar_url,
  }: IUpdateUserDTO) {
    return await this.prisma.user.update({
      where: { id },
      data: { first_name, last_name, email, avatar_url },
    });
  }

  async deleteUser(id: string) {
    return await this.prisma.user.delete({
      where: { id },
    });
  }
}
