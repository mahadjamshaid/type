import { db } from '../db/db';
import { users } from '../models/user.model';

export class UserController {
  static async insertUser(name: string, email: string) {
    try {
      const [user] = await db.insert(users).values({ name, email }).returning();
      return user;
    } catch (error) {
      console.error('Error in UserController.insertUser:', error);
      throw error;
    }
  }

  static async getUsers() {
    try {
      return await db.select().from(users).execute();
    } catch (error) {
      console.error('Error in UserController.getUsers:', error);
      throw error;
    }
  }
}
