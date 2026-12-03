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
    inorderTraversal(root) {
        let res= [];
        let stack = [];
        let curr = root;

        while (curr || stack.length > 0) {
            while(curr){
                stack.push(curr);
                curr = curr.left;
            }
            curr = stack.pop();
            res.push(curr.val);
            curr = curr.right;

        }

        return res; 


        // let result = [];
        // const inorder = ( x ) => {
        //   if (!x) {
        //     return;
        //   }
        // inorder(x.left);
        // result.push(x.val);
        // inorder(x.right);
        // };
       
        // inorder(root);
        // return result;

    }


}
