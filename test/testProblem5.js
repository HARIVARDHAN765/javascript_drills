const problem4 = require("../problem4");
const problem5 = require("../problem5");
const inventory = require("../inventory");

const years = problem4(inventory);
const olderCars = problem5(years);

console.log(olderCars);
console.log(olderCars.length);