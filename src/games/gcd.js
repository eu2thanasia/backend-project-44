import getRandomNumber from "./utils.js";

const MIN_NUMBER = 1;
const MAX_NUMBER = 100;

const getGcd = (a, b) => {
  while (b !== 0) {
    const remainder = a % b;
    a = b;
    b = remainder;
  }

  return a;
};

const getQuestionAndAnswer = () => {
  const firstNumber = getRandomNumber(MIN_NUMBER, MAX_NUMBER);
  const secondNumber = getRandomNumber(MIN_NUMBER, MAX_NUMBER);

  const question = `${firstNumber} ${secondNumber}`;
  const correctAnswer = String(getGcd(firstNumber, secondNumber));

  return [question, correctAnswer];
};

export default {
  rules: "Find the greatest common divisor of given numbers.",
  getQuestionAndAnswer,
};
