class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        let arr = new Set();
        nums.forEach((e) => {
            arr.add(e);
        });
        if (arr.size === nums.length) return false;
        return true;
    }
}
