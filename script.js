const primeFactorizationInput = document.querySelector('.prime-factorization')
const primeFactorizationOutput = document.querySelector(
  '.prime-factorization-output'
)
const exponentFormInput = document.querySelector('.exponent-form')
const exponentFormOutput = document.querySelector('.exponent-form-output')
const distinctPrimeInput = document.querySelector('.distinct-prime')
const distinctPrimeOutput = document.querySelector('.distinct-prime-output')
const powerfulNumberInput = document.querySelector('.powerful-number')
const powerfulNumberOutput = document.querySelector('.powerful-number-output')
const distinctProductNumberInput = document.querySelector('.distinct-product')
const distinctProductNumberOutput = document.querySelector(
  '.distinct-product-output'
)
const squareFreePrimeNumberInput = document.querySelector('.square-free-prime')
const squareFreePrimeNumberOutput = document.querySelector(
  '.square-free-prime-output'
)
const smithNumberInput = document.querySelector('.smith-number')
const smithNumberOutput = document.querySelector('.smith-number-output')
const uglyNumberInput = document.querySelector('.ugly-number')
const uglyNumberOutput = document.querySelector('.ugly-number-output')
const kaprekarNumberInput = document.querySelector('.kaprekar-number')
const kaprekarNumberOutput = document.querySelector('.kaprekar-number-output')
const happyNumberInput = document.querySelector('.happy-number')
const happyNumberOutput = document.querySelector('.happy-number-output')
const baseConNumberInput = document.querySelector('.number-base-con')
const baseConNumberOutput = document.querySelector('.number-base-con-output')
const swapVariableInput = document.querySelector('.swap-variable')
const swapVariableOutput = document.querySelector('.swap-variable-output')

function primeFactorization(input) {
  let factor = []
  for (let i = 2; i <= input; i++) {
    while (input % i === 0) {
      factor.push(i)
      input = input / i
    }
  }
  primeFactorizationOutput.innerHTML = factor
}

primeFactorizationInput.addEventListener('input', (e) => {
  primeFactorization(e.target.value)
})

function exponentForm(input) {
  let digits = ''
  for (let i = 2; i <= input; i++) {
    let count = 0
    while (input % i === 0) {
      count++
      input = input / i
    }
    if (count > 0) {
      digits += i + '^' + count + 'x'
    }
    exponentFormOutput.innerHTML = ` ${digits.slice(0, -1)}`
  }
}

exponentFormInput.addEventListener('input', (e) => {
  exponentForm(e.target.value)
})

function distinctPrimeCount(input) {
  if (!input) {
    return
  }
  let digit = ''
  for (let i = 2; i <= Math.sqrt(input); i++) {
    if (input % i === 0) {
      digit += i + ','
      while (input % i === 0) {
        input = input / i
      }
    }
  }
  if (input > 1) {
    digit += input + ','
  }
  distinctPrimeOutput.innerHTML = digit.slice(0, -1)
}

distinctPrimeInput.addEventListener('input', (e) => {
  distinctPrimeCount(e.target.value)
})

function checkPowerfulNumber(input) {
  if (!input) {
    powerfulNumberOutput.innerHTML = ''
    return
  }
  let isPowerfulNum = false
  for (let i = 2; i <= input; i++) {
    let count = 0
    while (input % i === 0) {
      count++
      input = input / i
    }
    if (count > 1) {
      isPowerfulNum = true
    } else {
      isPowerfulNum = false
    }
  }
  powerfulNumberOutput.innerHTML = `${
    isPowerfulNum ? 'Powerful Number' : 'Not Powerful Number'
  }`
}

powerfulNumberInput.addEventListener('input', (e) => {
  checkPowerfulNumber(e.target.value)
})

function distinctPrimeProduct(input) {
  if (!input) {
    distinctProductNumberOutput.innerHTML = ''
    return
  }
  let num = 1
  for (let i = 2; i <= input; i++) {
    let count = 0
    while (input % i === 0) {
      if (count === 0) {
        num *= i
      }
      count++
      input = input / i
    }
  }
  distinctProductNumberOutput.innerHTML = num
}

distinctProductNumberInput.addEventListener('input', (e) => {
  distinctPrimeProduct(e.target.value)
})

function checkSqtFreePrimeNum(input) {
  if (!input) {
    squareFreePrimeNumberOutput.innerText = ''
    return
  }
  let isSqtPrimeFree = false
  for (let i = 2; i <= input; i++) {
    let count = 0
    while (input % i === 0) {
      count++
      input = input / i
    }
    if (count > 1) {
      isSqtPrimeFree = true
    }
  }
  squareFreePrimeNumberOutput.innerText = `${
    isSqtPrimeFree ? 'Square Number' : 'Square-Free Number'
  }`
}

squareFreePrimeNumberInput.addEventListener('input', (e) => {
  checkSqtFreePrimeNum(e.target.value)
})

function checkSmithNumber(input) {
  if (!input) {
    smithNumberOutput.innerHTML = ''
    return
  }
  let sumOfDigits = (num) =>
    num
      .toString()
      .split('')
      .reduce((acc, curr) => acc + +curr, 0)
  let sum = sumOfDigits(input)
  let sumOfPrime = 0
  let isPrime = false
  let count = 0
  for (let i = 2; i <= input; i++) {
    while (input % i === 0) {
      sumOfPrime += sumOfDigits(i)
      count++
      isPrime = true
      input = input / i
    }
  }
  if (sum === sumOfPrime && isPrime && count > 1) {
    smithNumberOutput.innerHTML = 'Smith Number'
  } else {
    smithNumberOutput.innerHTML = 'Not Smith Number'
  }
}

smithNumberInput.addEventListener('input', (e) => {
  checkSmithNumber(e.target.value)
})

function checkUglyNumber(input) {
  if (!input || input <= 0) {
    uglyNumberOutput.innerText = ''
    return
  }
  let isUgly = false
  for (let num of [2, 3, 5]) {
    while (input % num === 0) {
      input = input / num
      if (input === 1) {
        isUgly = true
      }
    }
  }

  if (isUgly || input == 1) {
    uglyNumberOutput.innerText = 'Ugly Number'
  } else {
    uglyNumberOutput.innerText = 'Not Ugly Number'
  }
}

uglyNumberInput.addEventListener('input', (e) => {
  checkUglyNumber(e.target.value)
})

function checkKaprekarNumber(input) {
  if (!input || input == 0) {
    kaprekarNumberOutput.innerText = ''
    return
  }
  let sqt = input ** 2
  let left = Math.floor(sqt / Math.pow(10, input.length))
  let right = sqt % Math.pow(10, input.length)
  if (left + right == input) {
    kaprekarNumberOutput.innerText = 'Kaprekar Number'
  } else {
    kaprekarNumberOutput.innerText = 'Not Kaprekar Number'
  }
}

kaprekarNumberInput.addEventListener('input', (e) => {
  checkKaprekarNumber(e.target.value)
})

function checkHappyNumber(input) {
  if (!input) {
    happyNumberOutput.innerText = ''
    return
  }
  function makeSqtSum(num) {
    let sum = 0
    while (num > 0) {
      let remainder = num % 10
      sum += remainder ** 2
      num = Math.floor(num / 10)
    }
    return sum
  }

  let a = input
  let b = makeSqtSum(input)

  while (b !== 1 && a !== b) {
    a = makeSqtSum(a)
    b = makeSqtSum(makeSqtSum(b))
  }
  if (b === 1) {
    happyNumberOutput.innerText = 'Happy Number'
  } else {
    happyNumberOutput.innerText = 'Not Happy Number'
  }
}

happyNumberInput.addEventListener('input', (e) => {
  checkHappyNumber(e.target.value)
})

function numberBaseConversion(input) {
  const [num, from, to] = input.split(' ')

  if (!num || !from || !to || !(from > 1 && to > 1)) {
    baseConNumberOutput.innerText = ''
    return
  }

  function toNumber(num2, base) {
    let digits = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ'
    let dec = 0
    for (let letter of num2.toUpperCase()) {
      dec = dec * base + digits.indexOf(letter)
    }
    return dec
  }

  function fromNumber(dec, base) {
    let digits = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ'
    if (dec == 0) return '0'
    let result = ''
    while (dec > 0) {
      result = digits[dec % base] + result
      dec = Math.floor(dec / base)
    }
    return result
  }

  let decimal = toNumber(num, from)
  let finalResult = fromNumber(decimal, to)
  baseConNumberOutput.innerText = finalResult
}

baseConNumberInput.addEventListener('input', (e) => {
  numberBaseConversion(e.target.value)
})

function swapVariable(input) {
  let [a, b] = input.split(' ')
  if(!a || !b) {
    swapVariableOutput.innerText = ''
    return
  }
  a = +a + +b
  b = a - b
  a = a - b

  swapVariableOutput.innerHTML = `a :${a} <br> b:${b}`
}

swapVariableInput.addEventListener('input', (e) => {
  swapVariable(e.target.value)
})
