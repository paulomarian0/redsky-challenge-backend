import { Request, Response } from "express";
import { UserController } from "./user-controller";
import { UserService } from "./user-service";
import { IUser } from "./user-types";

// Mock do UserService
jest.mock("./user-service");

describe("UserController", () => {
  let userController: UserController;
  let mockUserService: jest.Mocked<UserService>;
  let mockRequest: Partial<Request>;
  let mockResponse: Partial<Response>;
  let mockJson: jest.Mock;
  let mockStatus: jest.Mock;
  let mockSend: jest.Mock;

  beforeEach(() => {
    // Reset mocks
    jest.clearAllMocks();

    // Mock do UserService
    mockUserService = {
      getUsers: jest.fn(),
      getUserById: jest.fn(),
      createUser: jest.fn(),
      updateUser: jest.fn(),
      deleteUser: jest.fn(),
    } as any;

    // Mock do Response
    mockJson = jest.fn();
    mockSend = jest.fn();
    mockStatus = jest.fn().mockReturnValue({ json: mockJson, send: mockSend });
    mockResponse = {
      json: mockJson,
      status: mockStatus,
      send: mockSend,
    };

    mockRequest = {};

    userController = new UserController(mockUserService);
  });

  describe("getUsers", () => {
    it("should return all users successfully", async () => {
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
      mockUserService.getUsers.mockResolvedValue(mockUsers);

      await userController.getUsers(mockRequest as Request, mockResponse as Response);

      expect(mockUserService.getUsers).toHaveBeenCalledTimes(1);
      expect(mockJson).toHaveBeenCalledWith(mockUsers);
      expect(mockStatus).not.toHaveBeenCalled();
    });

    it("should handle error when service throws", async () => {
      const error = new Error("Database connection failed");
      mockUserService.getUsers.mockRejectedValue(error);
      const consoleSpy = jest.spyOn(console, "error").mockImplementation();

      await userController.getUsers(mockRequest as Request, mockResponse as Response);

      expect(mockUserService.getUsers).toHaveBeenCalledTimes(1);
      expect(consoleSpy).toHaveBeenCalledWith(error);
      expect(mockStatus).toHaveBeenCalledWith(500);
      expect(mockJson).toHaveBeenCalledWith({ error: "Error fetching users" });

      consoleSpy.mockRestore();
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
      mockRequest.params = { id: "1" };
      mockUserService.getUserById.mockResolvedValue(mockUser);

      await userController.getUserById(mockRequest as Request, mockResponse as Response);

      expect(mockUserService.getUserById).toHaveBeenCalledWith("1");
      expect(mockJson).toHaveBeenCalledWith(mockUser);
      expect(mockStatus).not.toHaveBeenCalled();
    });

    it("should return 404 when user not found", async () => {
      mockRequest.params = { id: "999" };
      mockUserService.getUserById.mockResolvedValue(null);

      await userController.getUserById(mockRequest as Request, mockResponse as Response);

      expect(mockUserService.getUserById).toHaveBeenCalledWith("999");
      expect(mockStatus).toHaveBeenCalledWith(404);
      expect(mockJson).toHaveBeenCalledWith({ message: "User not found" });
    });

    it("should handle error when service throws", async () => {
      mockRequest.params = { id: "1" };
      const error = new Error("Database error");
      mockUserService.getUserById.mockRejectedValue(error);

      await userController.getUserById(mockRequest as Request, mockResponse as Response);

      expect(mockUserService.getUserById).toHaveBeenCalledWith("1");
      expect(mockStatus).toHaveBeenCalledWith(500);
      expect(mockJson).toHaveBeenCalledWith({ error: "Error fetching user" });
    });
  });

  describe("createUser", () => {
    it("should create user successfully", async () => {
      const userData = {
        first_name: "John",
        last_name: "Doe",
        email: "john@example.com",
        avatar_url: "http://example.com/avatar1.jpg",
      };
      const createdUser = {
        id: "1",
        ...userData,
      };
      mockRequest.body = userData;
      mockUserService.createUser.mockResolvedValue(createdUser);

      await userController.createUser(mockRequest as Request, mockResponse as Response);

      expect(mockUserService.createUser).toHaveBeenCalledWith(userData);
      expect(mockStatus).toHaveBeenCalledWith(201);
      expect(mockJson).toHaveBeenCalledWith(createdUser);
    });

    it("should create user without avatar_url", async () => {
      const userData = {
        first_name: "Jane",
        last_name: "Smith",
        email: "jane@example.com",
      };
      const createdUser = {
        id: "2",
        ...userData,
        avatar_url: null,
      };
      mockRequest.body = userData;
      mockUserService.createUser.mockResolvedValue(createdUser);

      await userController.createUser(mockRequest as Request, mockResponse as Response);

      expect(mockUserService.createUser).toHaveBeenCalledWith(userData);
      expect(mockStatus).toHaveBeenCalledWith(201);
      expect(mockJson).toHaveBeenCalledWith(createdUser);
    });

    it("should handle error when service throws", async () => {
      const userData = {
        first_name: "John",
        last_name: "Doe",
        email: "john@example.com",
      };
      mockRequest.body = userData;
      const error = new Error("Email already exists");
      mockUserService.createUser.mockRejectedValue(error);

      await userController.createUser(mockRequest as Request, mockResponse as Response);

      expect(mockUserService.createUser).toHaveBeenCalledWith(userData);
      expect(mockStatus).toHaveBeenCalledWith(500);
      expect(mockJson).toHaveBeenCalledWith({ error: "Error creating user" });
    });
  });

  describe("updateUser", () => {
    it("should update user successfully", async () => {
      const userData = {
        first_name: "John Updated",
        last_name: "Doe Updated",
        email: "john.updated@example.com",
        avatar_url: "http://example.com/avatar-updated.jpg",
      };
      const updatedUser = {
        id: "1",
        ...userData,
      };
      mockRequest.params = { id: "1" };
      mockRequest.body = userData;
      mockUserService.updateUser.mockResolvedValue(updatedUser);

      await userController.updateUser(mockRequest as Request, mockResponse as Response);

      expect(mockUserService.updateUser).toHaveBeenCalledWith({
        id: "1",
        ...userData,
      });
      expect(mockJson).toHaveBeenCalledWith(updatedUser);
      expect(mockStatus).not.toHaveBeenCalled();
    });

    it("should return 404 when user not found", async () => {
      const userData = {
        first_name: "John",
        last_name: "Doe",
        email: "john@example.com",
      };
      mockRequest.params = { id: "999" };
      mockRequest.body = userData;
      mockUserService.updateUser.mockResolvedValue(null as any);

      await userController.updateUser(mockRequest as Request, mockResponse as Response);

      expect(mockUserService.updateUser).toHaveBeenCalledWith({
        id: "999",
        ...userData,
      });
      expect(mockStatus).toHaveBeenCalledWith(404);
      expect(mockJson).toHaveBeenCalledWith({ message: "User not found" });
    });

    it("should handle error when service throws", async () => {
      const userData = {
        first_name: "John",
        last_name: "Doe",
        email: "john@example.com",
      };
      mockRequest.params = { id: "1" };
      mockRequest.body = userData;
      const error = new Error("Database error");
      mockUserService.updateUser.mockRejectedValue(error);

      await userController.updateUser(mockRequest as Request, mockResponse as Response);

      expect(mockUserService.updateUser).toHaveBeenCalledWith({
        id: "1",
        ...userData,
      });
      expect(mockStatus).toHaveBeenCalledWith(500);
      expect(mockJson).toHaveBeenCalledWith({ error: "Error updating user" });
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
      mockRequest.params = { id: "1" };
      mockUserService.deleteUser.mockResolvedValue(deletedUser);

      await userController.deleteUser(mockRequest as Request, mockResponse as Response);

      expect(mockUserService.deleteUser).toHaveBeenCalledWith("1");
      expect(mockStatus).toHaveBeenCalledWith(204);
      expect(mockSend).toHaveBeenCalled();
      expect(mockJson).not.toHaveBeenCalled();
    });

    it("should return 404 when user not found", async () => {
      mockRequest.params = { id: "999" };
      mockUserService.deleteUser.mockResolvedValue(null as any);

      await userController.deleteUser(mockRequest as Request, mockResponse as Response);

      expect(mockUserService.deleteUser).toHaveBeenCalledWith("999");
      expect(mockStatus).toHaveBeenCalledWith(404);
      expect(mockJson).toHaveBeenCalledWith({ message: "User not found" });
    });

    it("should handle error when service throws", async () => {
      mockRequest.params = { id: "1" };
      const error = new Error("Database error");
      mockUserService.deleteUser.mockRejectedValue(error);

      await userController.deleteUser(mockRequest as Request, mockResponse as Response);

      expect(mockUserService.deleteUser).toHaveBeenCalledWith("1");
      expect(mockStatus).toHaveBeenCalledWith(500);
      expect(mockJson).toHaveBeenCalledWith({ error: "Error deleting user" });
    });
  });
});
