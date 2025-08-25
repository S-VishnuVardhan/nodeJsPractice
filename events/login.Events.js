const EventEmitter = require("events");

const myEmmiter = new EventEmitter;

myEmmiter.on('userLoggIn',(userName)=>{
    console.log(`User logged in ${userName}`);
})

module.exports = myEmmiter;