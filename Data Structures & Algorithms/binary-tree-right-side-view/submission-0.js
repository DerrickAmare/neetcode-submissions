/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

class Solution {
    /**
     * @param {TreeNode} root
     * @return {number[]}
     */
    rightSideView(root) {

        let queue = [root];
        let res = [];
        let curr = root;

        if (!root) {
            return [];
        }

        while (queue.length > 0) {

            let levLength = queue.length;
            let level = [];
   
            for ( let i = 0; i < levLength; i++) {

                curr = queue.shift();
                level.push(curr.val);
                
                if (curr.left) {
                    queue.push(curr.left);
                }

                if (curr.right) {
                    queue.push(curr.right);
                }

            }

            res.push(level[level.length - 1]);

        }

    return res;


    }
}
