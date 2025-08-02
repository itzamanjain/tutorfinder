import {Router} from 'express'
import { upload } from '../middleware/multer.middleware.js'
import { loginuser, registeruser } from '../controller/user.controller.js'
import { jwtverify } from '../middleware/auth.middleware.js'
import { logoutuser } from '../controller/user.controller.js'
import { teacherdetails } from '../controller/Teacher.controller.js'

const router = Router()

router.route('/signup').post(upload.fields([{name:'avatar' , maxCount:1}]) , registeruser)
router.route('/signin').post(loginuser)
router.route('/logout').post( jwtverify, logoutuser)
router.route('/teacher').post(upload.fields([{name:"thumbnail" , maxCount: 1}]) ,jwtverify , teacherdetails)

export default router