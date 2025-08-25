 const passport = require('passport');

 const LocalStatergy = require('passport-local').Strategy;

 const USER = {userName : 'Vannila',password : "Vannila123"};

 passport.use(
    new LocalStatergy((username, password,done)=>{
        if(username === USER.userName && password === USER.password ){
        return done(null,USER);
        }
        else{
            return done(null ,false, { message : 'Invalid credidentials'});
        }

    })
 )

 module.exports=passport