const express=require('express');
const router=express.Router();
const {saveRedirectUrl}=require('../middleware.js');
const userController=require('../controllers/user.js');
const passport=require('passport');


router.route('/signup')
.get(userController.renderSignupForm)
.post(userController.signUp)


router.route('/login')
.get(userController.renderLoginForm)
.post(saveRedirectUrl,passport.authenticate('local', 
    {
  failureRedirect: '/login',
  failureFlash:true
}),
userController.logIn);
 

router.get('/logout',saveRedirectUrl,userController.logOut)



module.exports=router;