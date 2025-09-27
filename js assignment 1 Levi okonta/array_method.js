let num = [1,2,3,4,5]
let squarednum = num.map(n=> console.log(n*n))

let nums = [10,11,12,13,14,15, 16,17,18,19,20]
let oddnums = nums.filter(n => n%2 !==0)
console.log(oddnums)
let cubenums = oddnums.map(n => console.log(n*n*n))
console.log(cubenums)

// learn array functions pop push ship unship filter and map