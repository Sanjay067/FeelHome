const express = require('express');
const mongoose = require('mongoose');
const path = require('path');

const listingRouter = require('./routes/listing.js');
const reviewRouter = require('./routes/review.js');
const userRouter = require("./routes/user.js");

const ExpressError = require('./utils/ExpressError.js');

const method_override = require('method-override');
const { listingScheme } = require('./models/listing.js');
const ejsmate = require('ejs-mate');

const session = require('express-session');
const flash = require('connect-flash');
const passport = require('passport');
const LocalStrategy = require('passport-local');


const User = require('./models/user.js');


//Database Connection

async function main() {
    await mongoose.connect("mongodb://localhost:27017/Airbnb");
}
main()
    .then(() => {
        console.log("Connected to Db ");
    })
    .catch((err) => {
        console.log("Error :", err);
    })




//app
let port = 8080;

const app = express();

app.set('view engine', 'ejs');

app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname, '/public')));

app.use(express.urlencoded({ extended: true }));

app.engine('ejs', ejsmate);

app.use(method_override('_method'));

app.use(express.json());



//Routes

//root route
app.get('/', (req, res) => {
    let htmlCode = "<h1>Welcome To Airbnb</h1>";
    res.send(htmlCode);
})

//Express sessions



const sessionOptions = {
    secret: "keyIsneverASecret",
    resave: false,
    saveUninitialized: true,
    cookie: {
        expires: Date.now() + 7 * 24 * 60 * 60 * 1000,
        maxAge: 7 * 24 * 60 * 60 * 1000,
        httpOnly: true
    }
}


app.use(session(sessionOptions));
app.use(flash());

//Authentication

app.use(passport.initialize());
app.use(passport.session());

passport.use(new LocalStrategy(User.authenticate()))

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());


app.use((req, res, next) => {
    res.locals.success = req.flash('success');
    res.locals.error = req.flash('error');
    res.locals.currUser = req.user || null;
    next();
});


//user Signup
app.use('/', userRouter);

// listings
app.use('/listings', listingRouter);

//review 
app.use('/listings', reviewRouter);



// app.get('/login',wrapAsync(async(req,res)=>{
//     let user=new User({
//         username:"Eleven",
//         email:"eleven@gmail.com",
//     })

//     let registeredUser=await User.register(user,"okay1232");
//     res.send(registeredUser);
// }))

//error handling

app.use(/.*/, (req, res, next) => {
    next(new ExpressError(404, "Page not found"));
})


app.use((err, req, res, next) => {
    let { statusCode = 400, message } = err;
    res.status(statusCode).send(message);
})


//app
app.listen(port, () => {
    console.log("App is Live");
})
