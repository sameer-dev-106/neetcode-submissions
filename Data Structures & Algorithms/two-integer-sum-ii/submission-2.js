class Solution {
    /**
     * @param {number[]} numbers
     * @param {number} target
     * @return {number[]}
     */
    twoSum(numbers, target) {

        let left = 0;
        let right = numbers.length -1;
        const pointers = [];
        // [1,2,3,4]

        while(left<right) {
            const sum = numbers[left] + numbers[right];
            if(sum>target) {
                right--;
            } else if(sum<target) {
                left++;
            } else {
                pointers.push(left+1, right+1);
                break;
            }
        }

        return pointers;
    }
}
