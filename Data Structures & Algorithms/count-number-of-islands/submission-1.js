class Solution {
    /**
     * @param {character[][]} grid
     * @return {number}
     */
    numIslands(grid) {

        let islands = 0;
        let ROWS = grid.length;
        let COLS = grid[0].length;
        let visit = new Set();

        for (let r = 0; r < ROWS; r++ ) {
            for (let c = 0; c < COLS; c++) {

                if ( grid[r][c] === "1" && !visit.has(`${r},${c}`)) {
                    islands++;
                    dfs(r,c);

                }

            }
        }

        function dfs(r,c) {

             if (Math.min(r,c) < 0 || c >= COLS || r >= ROWS ||  grid[r][c] === '0' || visit.has(`${r},${c}`)) {
                return;

             }

               visit.add(`${r},${c}`);
               dfs(r-1,c);
               dfs(r+1,c);
               dfs(r,c-1);
               dfs(r,c+1);


        }

            return islands;
    }
}
