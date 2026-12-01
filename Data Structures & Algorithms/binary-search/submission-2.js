class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums, target) {
        return nums.indexOf(target);
    }


    binary(l,r, nums, target) {
        let mid = Math.floor((l+r)/2);
        if (l>r){
            return -1;
        }

        if ( nums[mid] === target){
            return mid;
        }

        if (nums[mid]>target){
           return binary(l,r-1,nums,target);
        } else {
            return binary (l+1,r,nums,target);
        }
        

    }
}
