import { body, validationResult } from 'express-validator';

function registerMiddleware() {
    return [
        body('fullname', "Full Name cannot be empty").notEmpty(),
        body('psw', "Password must have 8 char, 1 lowcase, 1 upcase, 1 num and 1 symbol").notEmpty().isStrongPassword({
            minLength: 8,
            minLowercase: 1,
            minUppercase: 1,
            minSymbols: 1,
            minNumbers: 1
        }),
        body('email', "Please enter a valid email").isEmail(),
        body("phone", "Enter a valid Number").isMobilePhone(),
    ]
}


function validationErrors(req,res, next){
    const errors = validationResult(req);
    if(!errors.isEmpty()){
        return res.status(400).json({errors: errors.array()});
    }
    next();
}

export {registerMiddleware, validationErrors};