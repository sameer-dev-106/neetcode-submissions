class Solution {
    /**
     * @param {number[]} height
     * @return {number}
     */
    trap(height) {
      let left = 0 ;
      let right = height.length-1;
      let leftmax = height[left];
      let rightmax = height[right];
      let water = 0 ;
        
        while(left < right){

            if(height[left] < height[right]){
                leftmax = Math.max(leftmax , height[left]),
                water += leftmax-height[left];
                left++
            }else{
                rightmax = Math.max(rightmax , height[right]),
                water +=rightmax-height[right];
                right--
            }
        }
        return water;
    }
}