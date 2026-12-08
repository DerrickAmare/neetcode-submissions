class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {

            if (s.length != t.length) {
                return false;
            }
            let hm = new Map();

            for (let c of s) {
                if ( hm.has(c)){
                    hm.set(c, hm.get(c)+1);
                } else {
                    hm.set(c , 1);
                }
            }


            for (let x of t) {
                if ( !hm.has(x)|| hm.get(x) === 0) {
                    return false;
                }
                hm.set(x, hm.get(x) - 1);
            }
            return true;
        // let ar1 = Array.from(s);
        // let ar2 = Array.from(t);

        // ar1.sort();
        // ar2.sort();

        // s = ar1.join("");
        // t = ar2.join("");

        // if (s === t) {
        //     return true;
        // }

        // return false;
    }
}
