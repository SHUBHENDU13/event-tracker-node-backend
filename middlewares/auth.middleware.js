import jwt from 'jsonwebtoken'

export const authenticationMiddleware = async function (req, res, next) {
    try {
        
        const tokenHeader = req.headers['authorization']
        
        if(!tokenHeader){
            return next();
        }
        
        if(!tokenHeader.startsWith('Bearer')){
            return res.status(400).json({ error: 'Auth header must begin with Bearer' })
        }
        
        const token = tokenHeader.split(' ')[1]
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        
        req.user = decoded;
        next();
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: 'Something went wrong' })
    }
}

export const ensureAuthenticated = async function (req, res, next){
    if(!req.user){
        return res.status(401).json({error: 'You must be authenticated'})
    }
    next();
}