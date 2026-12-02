function calculateTax(amount){
    return amount*0.10
}
console.log(calculateTax(100));

function convertToUpperCase(text){
    return text.toUpperCase()
}
console.log(convertToUpperCase("i love javascript"))

function findMaximum(num1,num2){
    return Math.max(num1,num2)
}
console.log(findMaximum(3,6))

function isPalindrome(word){
    const reversedWord = word.split("").reverse().join("");
    return word === reversedWord;
}
console.log(isPalindrome("EYE"))
console.log(isPalindrome("Kindiki"))

function calculateDiscountedPrice(originalPrice, discountPercentage){
    const discountAmount= originalPrice*(discountPercentage/100)
    return originalPrice-discountAmount
}
console.log(calculateDiscountedPrice(100,20))






// This is required for the test to function properly  
module.exports = { calculateTax, convertToUpperCase, findMaximum, isPalindrome, calculateDiscountedPrice };