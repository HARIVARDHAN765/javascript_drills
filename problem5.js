function problem5(years) {
  let olderCars = [];

  for (let i = 0; i < years.length; i++) {
    if (years[i] < 2000) {
      olderCars.push(years[i]);
    }
  }

  return olderCars;
}

module.exports = problem5;