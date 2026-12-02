class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
        let res = 0;
        const store = new Set(nums);

        for (let num of store) {
            if (!store.has(num - 1)) {
                let streak = 0,
                    curr = num;
                while (store.has(curr)) {
                    streak++;
                    curr++;
                }
                res = Math.max(res, streak);
            }

        }
        return res;
    }
}