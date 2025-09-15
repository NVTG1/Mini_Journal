// As we are going to check it with jwt secret therefore we need to import jwt
import jwt from 'jsonwebtoken';

// Cookies is generally an object
const isAuth = async (req, res, next) => {
    const token = req.cookies.token;

    if (!token) {
        return res.status(401).json({ message: "Token Not Found" });
    }

    try {
        // Verifying token
        const decoded = jwt.verify(token, process.env.JWT_SECRET); 
        console.log(decoded);  // We will get the id of the user whose token is this

        req.userId = decoded.id; 
        next(); // This will call the next middleware or controller otherwise the request will be stuck here
    
    } catch (error) {
        console.log(error);
        return res.status(401).json({ message: "Unauthorized" });
    }
}

export default isAuth;
