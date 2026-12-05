const getAppInfo = require("../src/app");


const app = getAppInfo();

if (app.status !== "healthy") {
  console.error("Application validation failed");
  process.exit(1);
};

console.log(`Application:${app.name}`);
console.log(`Version: ${app.version}`);
console.log(`Status: ${app.status}`);
