import { PrismaClient } from "@prisma/client";
import { UserService } from "./user-service";
import { ICreateUserDTO, IUpdateUserDTO } from "./user-types";
import { mockDeep, DeepMockProxy } from "jest-mock-extended";

describe("UserService", () => {
  let userService: UserService;
  let mockPrisma: DeepMockProxy<PrismaClient>;

  beforeEach(() => {
    mockPrisma = mockDeep<PrismaClient>();

    userService = new UserService(mockPrisma);
  });

  describe("getUsers", () => {
    it("should return all users", async () => {
      const mockUsers = [
        {
          id: "1",
          first_name: "John",
          last_name: "Doe",
          email: "john@example.com",
          avatar_url: "http://example.com/avatar1.jpg",
        },
        {
          id: "2",
          first_name: "Jane",
          last_name: "Smith",
          email: "jane@example.com",
          avatar_url: null,
        },
      ];
      mockPrisma.user.findMany.mockResolvedValue(mockUsers);

      const result = await userService.getUsers();

      expect(mockPrisma.user.findMany).toHaveBeenCalledTimes(1);
      expect(mockPrisma.user.findMany).toHaveBeenCalledWith();
      expect(result).toEqual(mockUsers);
    });
  });

  describe("getUserById", () => {
    it("should return user when found", async () => {
      const mockUser = {
        id: "1",
        first_name: "John",
        last_name: "Doe",
        email: "john@example.com",
        avatar_url: "http://example.com/avatar1.jpg",
      };
      mockPrisma.user.findUnique.mockResolvedValue(mockUser);

      const result = await userService.getUserById("1");

      expect(mockPrisma.user.findUnique).toHaveBeenCalledTimes(1);
      expect(mockPrisma.user.findUnique).toHaveBeenCalledWith({
        where: { id: "1" },
      });
      expect(result).toEqual(mockUser);
    });

    it("should return null when user not found", async () => {
      mockPrisma.user.findUnique.mockResolvedValue(null);

      const result = await userService.getUserById("999");

      expect(mockPrisma.user.findUnique).toHaveBeenCalledWith({
        where: { id: "999" },
      });
      expect(result).toBeNull();
    });
  });

  describe("createUser", () => {
    it("should create user with all fields", async () => {
      const userData: ICreateUserDTO = {
        first_name: "John",
        last_name: "Doe",
        email: "john@example.com",
        avatar_url: "http://example.com/avatar1.jpg",
      };
      const createdUser = {
        id: "1",
        first_name: "John",
        last_name: "Doe",
        email: "john@example.com",
        avatar_url: "http://example.com/avatar1.jpg",
      };
      mockPrisma.user.create.mockResolvedValue(createdUser);

      const result = await userService.createUser(userData);

      expect(mockPrisma.user.create).toHaveBeenCalledTimes(1);
      expect(mockPrisma.user.create).toHaveBeenCalledWith({
        data: userData,
      });
      expect(result).toEqual(createdUser);
    });

    it("should create user without avatar_url", async () => {
      const userData: ICreateUserDTO = {
        first_name: "Jane",
        last_name: "Smith",
        email: "jane@example.com",
      };
      const createdUser = {
        id: "2",
        ...userData,
        avatar_url: null,
      };
      mockPrisma.user.create.mockResolvedValue(createdUser);

      const result = await userService.createUser(userData);

      expect(mockPrisma.user.create).toHaveBeenCalledWith({
        data: userData,
      });
      expect(result).toEqual(createdUser);
    });
  });

  describe("updateUser", () => {
    it("should update user successfully", async () => {
      const userData: IUpdateUserDTO = {
        id: "1",
        first_name: "John Updated",
        last_name: "Doe Updated",
        email: "john.updated@example.com",
        avatar_url: "http://example.com/avatar-updated.jpg",
      };
      const updatedUser = {
        id: "1",
        first_name: "John Updated",
        last_name: "Doe Updated",
        email: "john.updated@example.com",
        avatar_url: "http://example.com/avatar-updated.jpg",
      };
      mockPrisma.user.update.mockResolvedValue(updatedUser);

      const result = await userService.updateUser(userData);

      expect(mockPrisma.user.update).toHaveBeenCalledTimes(1);
      expect(mockPrisma.user.update).toHaveBeenCalledWith({
        where: { id: "1" },
        data: {
          first_name: "John Updated",
          last_name: "Doe Updated",
          email: "john.updated@example.com",
          avatar_url: "http://example.com/avatar-updated.jpg",
        },
      });
      expect(result).toEqual(updatedUser);
    });
  });

  describe("deleteUser", () => {
    it("should delete user successfully", async () => {
      const deletedUser = {
        id: "1",
        first_name: "John",
        last_name: "Doe",
        email: "john@example.com",
        avatar_url: null,
      };
      mockPrisma.user.delete.mockResolvedValue(deletedUser);

      const result = await userService.deleteUser("1");

      expect(mockPrisma.user.delete).toHaveBeenCalledTimes(1);
      expect(mockPrisma.user.delete).toHaveBeenCalledWith({
        where: { id: "1" },
      });
      expect(result).toEqual(deletedUser);
    });
  });
});
