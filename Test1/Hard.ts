/*13.  First Non-Repeating Character  [5 Marks] 

Write a function firstUnique(str: string): string that returns the first character that does not repeat. 

Example:  firstUnique("aabbc")  →  "c"   |   firstUnique("abcd")  →  "a" */ 

function firstUnique(str: string): string {
    for (let ch of str) {
        if (str.indexOf(ch) === str.lastIndexOf(ch)) {
            return ch;
        }
    }
    return "";
}

console.log(firstUnique("aabbc")); 

/*Flatten a Nested Array  [5 Marks] 

Write a function flattenArray(arr: any[]): number[] that flattens a one-level nested array. 

Example:  flattenArray([1, [2, 3], 4])  →  [1, 2, 3, 4]*/ 

function flattenArray(arr:any[]):any[]{
    let result:number[]=[]
    for(let i of arr){
        if(Array.isArray(i)){
            for(let val of i){
                result.push(val);
            }
        }else{
            result.push(i);
        }
    } 
    return result
} 
console.log(flattenArray([1,2,3,[4,5,6],7])); 

/*Group Words by Length  [5 Marks] 

Write a function groupByLength(words: string[]): object that groups words by their character length. 

Example:  groupByLength(["hi", "cat", "dog", "go"])  →  { 2: ["hi", "go"], 3: ["cat", "dog"] }*/ 

function groupByLength(words: string[]): object {
    let result: { [key: number]: string[] } = {};

    for (let word of words) {
        let len = word.length;

        if (!result[len]) {
            result[len] = [];
        }

        result[len].push(word);
    }

    return result;
}

console.log(groupByLength(["hi", "cat", "dog", "go"])); 

/*Longest Word in a Sentence  [5 Marks] 

Write a function longestWord(sentence: string): string that returns the longest word in the given sentence. 

Example:  longestWord("I love TypeScript")  →  "TypeScript" */

function longestWord(sentence: string): string {
    let words = sentence.split(" ");
    let longest = "";

    for (let word of words) {
        if (word.length > longest.length) {
            longest = word;
        }
    }

    return longest;
}

console.log(longestWord("I love TypeScript")); 

/*Multi-User Login Validation  [5 Marks] 
You are given an array of user objects with username and password. 
Write a function login(users, username, password) that returns "Login Successful" if the credentials 
match any user, otherwise returns "Invalid Credentials". 

const users = [ 

  { username: "admin",   password: "1234" }, 

  { username: "trainer", password: "abcd" } 

]; 

Example:  login(users, "admin", "1234")  →  "Login Successful" 

  login(users, "admin", "wrong")  →  "Invalid Credentials"*/

 function login(users1:{username:string,password:string}[],usename:string,password:string):string{
    for(let user of users1){
        if(user.username==usename && user.password==password){
            return "Login Successful";
    }
    } 
    return "Invalid Login";
} 
const users = [ 

  { username: "admin",   password: "1234" }, 

  { username: "trainer", password: "abcd" } 

] 
console.log(login(users,"admin","1234"));