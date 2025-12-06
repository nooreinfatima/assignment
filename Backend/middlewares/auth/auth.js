import jwt from 'jsonwebtoken';
import config from 'config';

async function authMiddleware (req, res, next){
    try {
        let decoded = jwt.verify(req.headers["token"], config.get("SECRET_KEYS.JWT"));
        req.user = decoded;
        console.log(req.headers);
        next();
    } catch (error) {
        console.log(error);
        res.status(401).json({error: 'token expired or token error'});
    }
}


export default authMiddleware;