class Solution {
    /**
     * @param {number[][]} matrix
     * @param {number} target
     * @return {boolean}
     */
    searchMatrix(matrix, target) {
        if (matrix.length === 0) return false

        const rows = matrix.length
        const cols = matrix[0].length

        let t = 0
        let b = rows - 1
        let row = 0
        while (t <= b) {
            row = Math.floor((b - t) / 2) + t
            if (target < matrix[row][0]) b = row - 1
            else if (target > matrix[row][cols-1]) t = row + 1
            else break
        }

        let l = 0
        let r = cols - 1
        while (l <= r) {
            const m = Math.floor((r - l) / 2) + l
            if (target === matrix[row][m]) return true
            else if (target > matrix[row][m]) l = m + 1
            else r = m - 1
        }
        return false
    }
}
