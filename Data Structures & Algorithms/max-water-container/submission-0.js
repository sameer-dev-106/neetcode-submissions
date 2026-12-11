class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights) {
        let res = 0;
        let l = 0,
            r = heights.length - 1;

        while (l < r) {
            let area = (r - l) * Math.min(heights[l], heights[r]);
            res = Math.max(res, area);

            if (heights[l] < heights[r]) l += 1
            else r -= 1
        }
        return res;
    };
}
