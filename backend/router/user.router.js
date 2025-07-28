import {Router} from 'express'
import { upload } from '../middleware/multer.middleware.js'
import { loginuser, registeruser } from '../controller/user.controller.js'
import { jwtverify } from '../middleware/auth.middleware.js'
import { logoutuser } from '../controller/user.controller.js'

const router = Router()

router.route('/signup').post(upload.fields([{name:'avatar' , maxCount:1}]) , registeruser)
router.route('/signin').post(loginuser)
router.route('/logout').post( jwtverify, logoutuser)

export default router