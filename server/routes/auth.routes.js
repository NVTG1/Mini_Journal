import express from 'express';
import { signUp, signIn } from '../controllers/auth.controllers.js';

const authRouter = express.Router();

authRouter.post('/signup', signUp);  // Whenever we are hitting on signUp, the signUp controller runs
authRouter.post('/signin', signIn); // We are creating a post request for signIn

export default authRouter;  // We are exporting this to our index.js file 