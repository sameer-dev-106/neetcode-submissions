// class Node {
//   constructor(val, next = null, random = null) {
//       this.val = val;
//       this.next = next;
//       this.random = random;
//   }
// }

class Solution {
    /**
     * @param {Node} head
     * @return {Node}
     */
    copyRandomList(head) {
        const oldToCopy = new Map()
        oldToCopy.set(null, null)
        let curr = head

        while (curr) {
            let node = new Node(curr.val)
            oldToCopy.set(curr, node)
            curr = curr.next
        }

        curr = head
        while (curr) {
            const node = oldToCopy.get(curr)
            node.next = oldToCopy.get(curr.next)
            node.random = oldToCopy.get(curr.random)
            curr = curr.next
        }

        return oldToCopy.get(head)
    }
}
