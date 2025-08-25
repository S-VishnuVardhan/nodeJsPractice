
const express = require('express');
const passport = require("passport");
const myEmmiter = require("../events/login.Events");

const router = express.Routerouter();

router.get('/', (req, res) => {
    res.send(`<h1>Login Page</h1>
        <form method="POST" action="/login">
            <input name="username" placeholder="Username" required />
            <input name="password" type="password" placeholder="Password" required />
            <button type="submit">Login</button>
            </form>
        `)
});

router.post('/login', (req, res, next) => {
    passport.authenticate('local', (err, user, info) => {
        if(!user) return res.status(401).send('Login failed');
        req.user = user;
        myEmitter.emit('userLoggedIn', user.username);
        res.redirect('/dashboard');
    }) (req, res, next);
});

module.exports = router;