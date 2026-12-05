class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    subsets(nums) {
  


        let res = [];
        let subset = [];

        function dfs(i) {
            if (i >= nums.length) {
                res.push(subset.slice());
                return;
            }

            subset.push(nums[i]);
            dfs(i+1);


            subset.pop();
            dfs(i+1);

        }

        dfs(0);

        return res;



    //   let res = [[]];

    //   for (let num of nums) {
    //     let size = res.length;
    //     for ( let i = 0; i < size; i++ ) {
    //         let subset = res[i].slice();
    //             subset.push(num);
    //             res.push(subset);
    //     }
    //   }

    //     return res;

    }
}
