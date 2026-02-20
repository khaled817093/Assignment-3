/*function signature/sample */
function finalScore (omr) {
    //write your code here
    const right = omr.right;
    const wrong = omr.wrong;
    const skip = omr.skip;
    if (right + wrong + skip !== 100) {
        return "Invalid";
    }
    const omrtotal = (right * 1 ) - (wrong * 0.5)
    return Math.round(omrtotal);
}
// console.log(finalScore({ right: 70, wrong: 20, skip: 10 }));
// console.log(finalScore({ right: 60, wrong: 30, skip: 10 }));
// console.log(finalScore({ right: 80, wrong: 25, skip: 0 }));
// console.log(finalScore("!@#"));
// console.log(finalScore(["Raj"]));