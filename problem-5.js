function analyzeText(str) {
    // Your code here
    if (typeof str !== 'string' || str.trim().length === 0) {
        return "Invalid";
    }
    const token = str.split(' ').join('').length;
    const words = str.split(' ');
    let longestWord = '';
    words.forEach(word => {
        if (word.length > longestWord.length) {
            longestWord = word;
        }
    });
    return {
        longwords : longestWord,
        token :token,
    };
    

}
// const exampletext1= analyzeText("I am a little honest person");
// console.log(exampletext1);
// const exampletext2= analyzeText("Hello world");
// console.log(exampletext2);
// const exampletext3= analyzeText("Keep coding keep shining");
// console.log(exampletext3);
// const exampletext4= analyzeText(12345);
// console.log(exampletext4);
// const exampletext5= analyzeText("Programming is fun");
// console.log(exampletext5);
// const exampletext6= analyzeText("A quick brown fox");
// console.log(exampletext6);
// const exampletext7= analyzeText(" ");
// console.log(exampletext7);


