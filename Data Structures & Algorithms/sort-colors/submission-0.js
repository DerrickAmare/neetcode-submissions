class Solution {
    /**
     * @param {number[]} nums
     * @return {void} Do not return anything, modify nums in-place instead.
     */
    sortColors(nums) {
        
        let counter = [0,0,0];

        for ( let i = 0; i < nums.length; i++) {

            counter[nums[i]] += 1;

        }

        let j = 0;
        for ( let c = 0; c < counter.length; c++) {
            for ( let v = 0; v < counter[c]; v++) {
                nums[j] = c;
                j++;
            }
        }
        return nums;
    }
}
