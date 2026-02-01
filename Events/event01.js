const EventEmitter = require("events");

const eventEmitter = new EventEmitter();

eventEmitter.on("greet", (username) => {
  console.log(`Hello ${username} and welcome to events in node js`);
});

eventEmitter.on("greet", (username) => {
  console.log(`Hey ${username} and node js is here`);
});

eventEmitter.once("pushnotify", () => {
  console.log("This event will run only once");
});


// Emit the event
// eventEmitter.emit("greet", "hitesh");
// eventEmitter.emit("greet", "chai");
// eventEmitter.emit("pushnotify");
// eventEmitter.emit("pushnotify");
// eventEmitter.emit("greet", "code");

const myListener = () => console.log("I am a test listener");

eventEmitter.on("test", myListener);

eventEmitter.emit("test");
eventEmitter.emit("test");

eventEmitter.removeListener("test", myListener);

eventEmitter.emit("test");
