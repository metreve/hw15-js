// 1.⁠ ⁠მარტივი გამრავლება
// ფუნქციამ უნდა მიიღოს ორი რიცხვი და დააბრუნოს მათი ნამრავლი. მაგალითად, თუ არგუმენტები არიან 3 და 4, ფუნქციამ უნდა დააბრუნოს 12.

const { type } = require("express/lib/response");

// function multiply(a, b) {
//     // აქ ჩაწერე შენი კოდი
// }
//

function multiply(a, b) {
  return a * b;
}

multiply(3, 5);

// 2.⁠ ⁠ასაკის შემოწმება
// ფუნქციამ უნდა მიიღოს ასაკი და დააბრუნოს "შენ ხარ სრულწლოვანი", თუ ასაკი 18-ზე მეტია ან ტოლია, წინააღმდეგ შემთხვევაში უნდა დააბრუნოს "შენ ხარ არასრულწლოვანი".

// function checkAge(age) {
//     // აქ ჩაწერე შენი კოდი
// }

function checkAge(age) {
  if (age > 18) {
    return "user is over the age of 18";
  } else if (age === 18) {
    return "user is 18 years old";
  } else {
    return "user is under the age of 18";
  }
}

checkAge(17);

//  3.⁠ ⁠რიცხვი ლუწია თუ კენტი
// ფუნქციამ უნდა მიიღოს რიცხვი და გამოითვალოს, თუ ის ლუწია ან კენტი და დააბრუნოს შესაბამისი ტექსტი.

// function isEvenOrOdd(num) {
//     // აქ ჩაწერე შენი კოდი
// }

function isEvenOrOdd(number) {
  if (number % 2 === 0) {
    return number + " is an even number";
  } else {
    return number + " is an odd number";
  }
}

isEvenOrOdd(5);

//  4.⁠ ⁠switch case – დღეების დასახელება
// ფუნქციამ უნდა მიიღოს 1-დან 7-მდე რიცხვი და switch case-ების გამოყენებით დააბრუნოს შესაბამისი დღის სახელი (მაგ. 1 - ორშაბათი, 2 - სამშაბათი და ა.შ.).

// function getDayName(dayNumber) {
//     // აქ ჩაწერე შენი კოდი
// }

function getDayName(dayNumber) {
  if (typeof dayNumber !== "number") {
    return dayNumber + " Is not a valid number";
  }

  if (dayNumber > 7 || dayNumber < 1) {
    return dayNumber + " Is not a valid day number (has to be between 1 and 7)";
  }

  switch (dayNumber) {
    case 1:
      return "Monday";
    case 2:
      return "Tuesday";
    case 3:
      return "Wednesday";
    case 4:
      return "Thursday";
    case 5:
      return "Friday";
    case 6:
      return "Saturday";
    case 7:
      return "Sunday";

    default:
      break;
  }
}

console.log(getDayName(3));

//  5.⁠ ⁠ორი რიცხვის შედარება
// ფუნქციამ უნდა მიიღოს ორი რიცხვი და დააბრუნოს "პირველი რიცხვი უფრო დიდია", "მეორე რიცხვი უფრო დიდია" ან "ორივე რიცხვი ტოლია".

// function compareNumbers(a, b) {
//     // აქ ჩაწერე შენი კოდი
// }

function compareNumbers(arg1, arg2) {
  if (typeof arg1 !== "number" || typeof arg2 !== "number") {
    return "One of the arguments provided was not a number";
  }

  if (arg1 > arg2) {
    return arg1 + " is more than " + arg2;
  } else if (arg1 < arg2) {
    return arg1 + " is less than " + arg2;
  } else {
    return "Numbers " + arg1 + " and " + arg2 + " are equal";
  }
}

compareNumbers(3, 5);

//  6.⁠ ⁠ოთხი მოქმედების კალკულატორი
// ფუნქცია უნდა მიიღოს ორი რიცხვი და ოპერატორი (+, -, *, /) და შესაბამისი ოპერატორის მიხედვით გამოითვალოს შედეგი.

// function calculator(a, b, operator) {
//     // აქ ჩაწერე შენი კოდი
// }

function calculator(num1, num2, op) {
  if (typeof num1 !== "number" || typeof num2 !== "number") {
    return "Invalid number provided";
  }

  switch (op) {
    case "Addition":
      return num1 + num2;
    case "Subtraction":
      return num1 - num2;
    case "Multiplication":
      return num1 * num2;
    case "Division":
      return num1 / num2;

    default:
      return op + " is not a valid operator name";
  }
}

calculator(3, 4, "Addition");

//  7.⁠ ⁠ტემპერატურის კონვერტორი
// ფუნქცია უნდა მიიღოს ტემპერატურა ცელსიუსში და დააბრუნოს ფარენჰეიტში კონვერტირებული მნიშვნელობა. ფორმულა:
// F=C×9/5+32.

// function celsiusToFahrenheit(celsius) {
//     // აქ ჩაწერე შენი კოდი
// }

function celsiusToFahrenheit(c) {
  if (typeof c !== "number") {
    return "Provided argument is not a number";
  }

  let F = (c * 9) / 5 + 32;
  return F;
}

celsiusToFahrenheit(64);

//  8.⁠ ⁠მაქსიმალური რიცხვის პოვნა
// ფუნქციამ უნდა მიიღოს სამი რიცხვი და დააბრუნოს მათ შორის მაქსიმალური მნიშვნელობა.

// function findMax(a, b, c) {
//     // აქ ჩაწერე შენი კოდი
// }

function findMax(arg1, arg2, arg3) {
  if (
    typeof arg1 !== "number" ||
    typeof arg2 !== "number" ||
    typeof arg3 !== "number"
  ) {
    return "Provided argument is not a number";
  }

  return Math.max(arg1, arg2, arg3);
}

console.log(findMax(1, 2, 12));

//  9.⁠ ⁠რიცხვი დადებითია თუ უარყოფითი
// ფუნქციამ უნდა მიიღოს რიცხვი და შეამოწმოს, დადებითია თუ უარყოფითი. დააბრუნოს შესაბამისი ტექსტი.

// function checkSign(num) {
//     // აქ ჩაწერე შენი კოდი
// }

function checkSign(num) {
  if (typeof num !== "number") {
    return "Provided argument is not a number";
  }

  if (Math.sign(num) === 1) {
    return num + " is a positive number";
  } else if (Math.sign(num) === -1) {
    return num + " is a negative number";
  } else {
    return num + " equals to 0";
  }
}

// 10.⁠ ⁠switch case – თვეების დასახელება
// ფუნქციამ უნდა მიიღოს 1-დან 12-მდე რიცხვი და switch case-ების გამოყენებით დააბრუნოს შესაბამისი თვის სახელი (მაგ. 1 - იანვარი, 2 - თებერვალი და ა.შ.).

// function getMonthName(monthNumber) {
//     // აქ ჩაწერე შენი კოდი
// }

function getMonthName(monthNumber) {
  if (typeof monthNumber !== "number") {
    return monthNumber + " is not a number";
  }

  if (monthNumber < 1 || monthNumber > 12) {
    return monthNumber + " has to be a number between 1 and 12";
  }

  switch (monthNumber) {
    case 1:
      return "January";
    case 2:
      return "February";
    case 3:
      return "March";
    case 4:
      return "April";
    case 5:
      return "May";
    case 6:
      return "June";
    case 7:
      return "July";
    case 8:
      return "August";
    case 9:
      return "September";
    case 10:
      return "October";
    case 11:
      return "November";
    case 12:
      return "December";

    default:
      break;
  }
}

// 11.⁠ ⁠გამრავლების მნიშვნელობა
// ფუნქცია უნდა მიიღოს ერთი რიცხვი და თუ რიცხვი 5-ის ტოლია ან მეტი, დააბრუნოს მისი ნამრავლი 10-ზე. წინააღმდეგ შემთხვევაში დააბრუნოს "რიცხვი მცირეა".

// function multiplyIfGreaterThanFive(num) {
//     // აქ ჩაწერე შენი კოდი
// }

function multiplyIfGreaterThanFive(arg) {
  if (typeof arg !== "number") {
    return arg + " is not a number";
  }

  if (arg < 5) {
    return arg + " is smaller than 5";
  }

  return arg * 10;
}

multiplyIfGreaterThanFive(6);

// 12.⁠ ⁠switch case – სეზონის შემოწმება
// ფუნქციამ უნდა მიიღოს 1-დან 4-მდე რიცხვი და switch case-ებით დააბრუნოს შესაბამისი სეზონი (1 - გაზაფხული, 2 - ზაფხული, 3 - შემოდგომა, 4 - ზამთარი).

// function getSeason(seasonNumber) {
//     // აქ ჩაწერე შენი კოდი
// }

function getSeason(num) {
  if (typeof num !== "number") {
    return num + " has to be a number";
  }

  if (num < 1 || num > 4) {
    return num + " has to be between 1 and 4";
  }
  switch (num) {
    case 1:
      return "Autumn";
    case 2:
      return "Summer";
    case 3:
      return "Spring";
    case 4:
      return "Winter";

    default:
      break;
  }
}

// 13.⁠ ⁠მარტივი აღრიცხვის ფუნქცია
// ფუნქციამ უნდა მიიღოს ფასის მნიშვნელობა და შეამოწმოს, არის თუ არა იგი 100-ზე მეტი. თუ კი, დააბრუნოს "ფასი მაღალია", წინააღმდეგ შემთხვევაში დააბრუნოს "ფასი ნორმალურია".

// function checkPrice(price) {
//     // აქ ჩაწერე შენი კოდი
// }

function checkPrice(priceNum) {
  if (typeof priceNum !== "number") {
    return priceNum + " has to be a number";
  }

  if (priceNum < 0) {
    return "the price cannot be negative";
  }

  if (priceNum > 100) {
    return "The price is high";
  } else if (priceNum > 0) {
    return "The price is normal";
  } else {
    return "The price is free";
  }
}

// 14.⁠ ⁠switch case – მათემატიკური ოპერატორების შემოწმება
// ფუნქცია უნდა მიიღოს ორი რიცხვი და ოპერატორი (+, -, *, /) და switch case-ების გამოყენებით დააბრუნოს შესაბამისი მოქმედების შედეგი.

// function switchCalculator(a, b, operator) {
//     // აქ ჩაწერე შენი კოდი
// }

// es ukve davwere

function switchCalculator(num1, num2, op) {
  if (typeof num1 !== "number" || typeof num2 !== "number") {
    return "Invalid number provided";
  }

  switch (op) {
    case "Addition":
      return num1 + num2;
    case "Subtraction":
      return num1 - num2;
    case "Multiplication":
      return num1 * num2;
    case "Division":
      return num1 / num2;

    default:
      return op + " is not a valid operator name";
  }
}

switchCalculator(1, 2, "Addition");

// 15.⁠ ⁠რიცხვების დადებითი ჯამი
// ფუნქციამ უნდა მიიღოს ორი რიცხვი და თუ ორივე დადებითია, დააბრუნოს მათი ჯამი. წინააღმდეგ შემთხვევაში დააბრუნოს "მინიმუმ ერთი რიცხვი უარყოფითია".

// function positiveSum(a, b) {
//     // აქ ჩაწერე შენი კოდი
// }

function positiveSum(a, b) {
  if (typeof a !== "number" || typeof b !== "number") {
    return "The arguments given have to be numbers";
  }

  if (Math.sign(a) !== 1 || Math.sign(b) !== 1) {
    return "Both of the provided numbers need to be positive";
  }

  return a + b;
}

positiveSum(5, 4);
