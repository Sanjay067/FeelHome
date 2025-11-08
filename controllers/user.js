const User = require('../models/user.js');
const wrapAsync = require('../utils/wrapAsync.js');



module.exports.renderSignupForm = (req, res) => {
    if (req.isAuthenticated()) {
        req.flash('success', "You are already logged in");
        return res.redirect('/listings');
    }
    res.render('users/user.ejs');
}

module.exports.signUp = wrapAsync(async (req, res) => {
    try {
        if (req.isAuthenticated()) {
            req.flash('success', "You are already logged in");
            return res.redirect('/listings');
        }
        ``
        const { username, email, password } = req.body;
        const user = new User({ username, email });
        let registerdUser = await User.register(user, password);
        req.login(registerdUser, (err) => {
            if (err) {
                next(err);
            }
            req.flash('success', 'Welcome to FeelHome');
            res.redirect('/listings');
        })
    }
    catch (err) {
        console.log(err.message);
        req.flash('error', err.message);
        res.redirect('/signup');
    }
})

module.exports.renderLoginForm = (req, res) => {
    if (req.isAuthenticated()) {
        req.flash('success', "You are already logged in");
        return res.redirect('/listings');
    }
    res.render('users/login.ejs');
}

module.exports.logIn = async (req, res) => {
    req.flash('success', 'Welcome back to FeelHome');
    if (res.locals.redirectUrl != null) {
        return res.redirect(res.locals.redirectUrl);
    }
    res.redirect('/listings');
}

module.exports.logOut = async (req, res, next) => {
    req.logout((err) => {
        console.log(res.locals.redirectUrl);
        if (err) {
            return next(err);
        }
        else if (res.locals.redirectUrl != null) {
            return res.redirect(res.locals.redirectUrl);
        }
        res.redirect('/listings');
    })

}