class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
        const map = {
            "(": ")",
            "{": "}",
            "[": "]",
        };

        const stack = [s[0]];

        // Traverse s
        for (let i = 1; i < s.length; i++) {
            if (stack.length > 0 && map[stack[stack.length - 1]] === s[i]) {
                stack.pop();
            } else {
                stack.push(s[i]);
            }
        }

        return stack.length === 0;
    }
}
