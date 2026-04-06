/*Palindrome Check  [7 Marks]

Write a function isPalindrome(str: string): boolean that returns true if the string reads the same forwards and backwards.

Example:  isPalindrome("madam")  →  true   |   isPalindrome("hello")  →  false */
function isPalindrome(str) {
    var reverse = "";
    for (var i = str.length - 1; i >= 0; i--) {
        reverse += str[i];
    }
    if (reverse === str) {
        return true;
    }
    else {
        return false;
    }
}
console.log(isPalindrome("madam"));
/* Character Frequency  [7 Marks]

Write a function charFrequency(str: string): object that returns how many times each character appears.

Example:  charFrequency("aab")  →  { a: 2, b: 1 }

 */
function charFrequency(str) {
    var result = {};
    for (var _i = 0, str_1 = str; _i < str_1.length; _i++) {
        var ch = str_1[_i];
        if (result[ch]) {
            result[ch]++;
        }
        else {
            result[ch] = 1;
        }
    }
    return result;
}
console.log(charFrequency("aab"));
