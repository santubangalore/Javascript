
function FindFactorial(num,memo = {}) { 
    if (num === 0) {
        return 1;
    }
    if (memo[num]) {
        return memo[num];
    }
   for (let i = num - 1; i >= 1; i--) {
        num *= i;
    }
    memo[num] = num;
    return num;
}

console.log(FindFactorial(64));
