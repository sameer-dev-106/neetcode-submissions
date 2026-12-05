class Solution {
    /**
     * @param {string[]} tokens
     * @return {number}
     */
    evalRPN(tokens) {
        let valid = "+*/-";
        let stack = [];
        for (let t of tokens) {
            if (valid.includes(t)) {
                let b = stack.pop();
                let a = stack.pop();
                let sum = 0
                if (t === "+") {
                    sum = a + b;
                }
                if (t === "-") {
                    sum = a - b;
                }
                if (t === "*") {
                    sum = a * b;
                }
                if (t === "/") {
                    sum = Math.trunc(a / b);
                }
                // sum = eval((a) + t + (b));
                stack.push(Number(sum));
            } else {
                stack.push(Number(t));
            }
        }
        return stack[0];
    }
}
