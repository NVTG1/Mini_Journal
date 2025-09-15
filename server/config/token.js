// Generate Token

import jwt from 'jsonwebtoken';

const genToken = (id) => {

    // Whenever a user signs in or signs up, we generate a token for that user
    try {
        // This generates token
        const token = jwt.sign({id}, process.env.JWT_SECRET, {expiresIn: '30d'});  // user id, with what we are signing it with (i.e, our secret), and expires in 1 day

        // Whenever we generate a token, we have to store it somewhere (usually in local storage or cookies)
        // We need to return the token

        return token;
    }
    catch(error) {
        throw new Error("Error in generating token");
    }
};

// We will use these tokens in the login and signup routes

export default genToken;