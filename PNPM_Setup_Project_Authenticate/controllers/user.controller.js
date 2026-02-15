import bcrypt from 'bcryptjs';
import db from '../db/index.js';
import { usersTable } from '../db/schema.js';
import { eq } from 'drizzle-orm';

 
export const signupUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: 'Name, Email and password fields are required',
      });
    }

    // Generate salt manually
    const salt = await bcrypt.genSalt(10);

    // Hash password using generated salt
    const hashedPassword = await bcrypt.hash(password, salt);

    // Insert into database
    await db.insert(usersTable).values({
      name,
      email,
      password: hashedPassword,
      salt: salt,
    });

    return res.status(201).json({
      message: 'User registered successfully',
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: 'Server error',
    });
  }
};
 
export const getAllUsers = async (req, res) => {
  try {
    const data = await db.select().from(usersTable);

    return res.json(data);

  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Server error' });
  }
};

export const getUserById = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await db
      .select()
      .from(usersTable)
      .where(eq(usersTable.id, id));

    if (!user.length) {
      return res.status(404).json({
        message: 'User not found',
      });
    }

    return res.json(user[0]);

  } catch (error) {
    console.error("REAL ERROR:", error);
    return res.status(500).json({ message: 'Server error' });
  }
};

export const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email } = req.body;

    await db
      .update(usersTable)
      .set({ name, email })
      .where(eq(usersTable.id, id));

    return res.json({ message: 'User updated successfully' });

  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Server error' });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    await db
      .delete(usersTable)
      .where(eq(usersTable.id, id));

    return res.json({ message: 'User deleted successfully' });

  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Server error' });
  }
};
