/*Palindrome Check  [7 Marks] 

Write a function isPalindrome(str: string): boolean that returns true if the string reads the same forwards and backwards. 

Example:  isPalindrome("madam")  →  true   |   isPalindrome("hello")  →  false */ 
function isPalindrome(str:string):boolean{
    let reverse:string="";
    for(let i=str.length-1;i>=0;i--){
        reverse+=str[i];
    } 
    if(reverse===str){
        return true
    }else{
        return false
    }
} 
console.log(isPalindrome("madam")); 

/* Character Frequency  [7 Marks] 

Write a function charFrequency(str: string): object that returns how many times each character appears. 

Example:  charFrequency("aab")  →  { a: 2, b: 1 } 

 */
function charFrequency(str: string): object {
    let result: { [key: string]: number } = {};

    for (let ch of str) {
        if (result[ch]) {
            result[ch]++;
        } else {
            result[ch] = 1;
        }
    }

    return result;
}

console.log(charFrequency("aab")); 

/* Email Validation  [7 Marks] 

Write a function isValidEmail(email: string): boolean that returns true only if the email contains @ and a dot (.) after @. 

Example:  isValidEmail("test@example.com")  →  true   |   isValidEmail("testexample.com")  →  false */

function isValidEmail(email: string): boolean {
    let atIndex = email.indexOf("@");
    let dotIndex = email.indexOf(".");

    return atIndex > 0 && dotIndex > atIndex;
}

console.log(isValidEmail("test@example.com")); //true
console.log(isValidEmail("testexample.com"));  //false
