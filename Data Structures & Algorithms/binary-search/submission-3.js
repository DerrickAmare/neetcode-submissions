class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums, target) {
        return this.binary(0,nums.length-1,nums,target);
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
           return this.binary(l,mid-1,nums,target);
        } else {
            return this.binary (mid+1,r,nums,target);
        }
        

    }
}
