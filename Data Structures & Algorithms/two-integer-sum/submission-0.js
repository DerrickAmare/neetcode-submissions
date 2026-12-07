class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        
  
        let c = new Map();

        for (let i = 0; i < nums.length; i++) {
            
          let dif = target - nums[i];

            if (c.has(dif)) {

                return [c.get(dif), i];
            }

            c.set(nums[i], i);

            
        }

        return [];
    }
}
