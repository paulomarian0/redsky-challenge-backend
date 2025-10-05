import { Request, Response } from "express";
import { UserService } from "./user-service";

export class UserController {
  constructor(private userService: UserService) {}

  async getUsers(_: Request, res: Response) {
    try {
      const users = await this.userService.getUsers();
      res.json(users);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Error fetching users" });
    }
  }

  async getUserById(req: Request, res: Response) {
    const { id } = req.params;
    try {
      const user = await this.userService.getUserById(id);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      return res.json(user);
    } catch (error) {
      res.status(500).json({ error: "Error fetching user" });
    }
  }

  async createUser(req: Request, res: Response) {
    const { first_name, last_name, email, avatar_url } = req.body;
    try {
      const user = await this.userService.createUser({
        first_name,
        last_name,
        email,
        avatar_url,
      });
      res.status(201).json(user);
    } catch (error) {
      res.status(500).json({ error: "Error creating user" });
    }
  }

  async updateUser(req: Request, res: Response) {
    const { id } = req.params;
    const { first_name, last_name, email, avatar_url } = req.body;
    try {
      const user = await this.userService.updateUser({
        id,
        first_name,
        last_name,
        email,
        avatar_url,
      });
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      return res.json(user);
    } catch (error) {
      res.status(500).json({ error: "Error updating user" });
    }
  }

  async deleteUser(req: Request, res: Response) {
    const { id } = req.params;
    try {
      const user = await this.userService.deleteUser(id);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      return res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Error deleting user" });
    }
  }
}
