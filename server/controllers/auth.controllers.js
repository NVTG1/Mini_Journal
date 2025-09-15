//  In authentication there are 3 things:
// 1. SignUp
// 2. Login
// 3. SignOut

import genToken from "../config/token.js";
import User from "../models/user.model.js"; // To get the user model
import bcrypt from "bcryptjs"; // For hashing the password

// SignUp
export const signUp = async (req, res) => {
  const { username, email, password } = req.body;

  try {
    // Validate User Data
    if (!username || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Check whether email is unique or not
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already exists" });
    }

    // Validate for UserName
    const existingUserName = await User.findOne({ username });
    if (existingUserName) {
      return res.status(400).json({ message: "Username already exists" });
    }

    // Password Strength
    if (password.length < 6) {
      return res
        .status(400)
        .json({ message: "Password must be at least 6 characters long" });
    }

    // Hash the password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create new user: Use the model add all the data and create a new user
    const newUser = await User.create({
      username,
      email,
      password: hashedPassword,
    }); // We are storing the hashed password in DB

    const token = await genToken(newUser._id); // We are generating a token for the new user
    res.cookie('token', token , {
         httpOnly:true,
         sameSite:true,
         maxAge: 30*24*60*60*1000 // 30 days
    });

    res.status(201).json({ message: "User created successfully", token });
  } catch (error) {
    res.status(500).json({ message: "Internal server error", error });
  }
};

// We are going to export this to our routes

// SignIn Controller

export const signIn = async (req, res) => {
  // username and password
  // need to verify whether the user exists or not
  // bcrypt compare password
  // we allow the user to log in

  try {
    const { username, password } = req.body; // Creating object and passing the data as parameters

    if (!username || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const user = await User.findOne({ username });

    if (!user) {
      return res.status(400).json({ message: "Invalid User" });
    }

    const passwordMatch = await bcrypt.compare(password, user.password); // The passwordreceived and the user password are passed

    if (!passwordMatch) {
      return res.status(400).json({ message: "Incorrect Password" });
    }

    const token = await genToken(user._id); // We are generating a token for the user

    // We have to store the token in a cookie
    res.cookie("token", token, {
        httpOnly: true,  // This cookie cannot be accessed by any client side script (only http requests)
        sameSite: true,  // This cookie will be sent only to the same site (not third party sites) (CSRF protection)
        maxAge: 30 * 24 * 60 * 60 * 1000  // This cookie will be valid for 30 days
    });

    res.status(200).json({ message: "SignIn successful"});
  } catch (error) {
    res.status(500).json({ message: "Internal server error"});
  }
};
