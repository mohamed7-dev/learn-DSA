/**
 * a binary heap is similar to binary trees with different rules:
 * max binary heap -> parent nodes are always greater than their child nodes.
 * min binary heap -> child nodes are always greater than their parent nodes.
 */

/** rules
 * binary heaps are as compact as possible meaning that insertion works in order
 * from left to right so no empty child nodes are left.
 * also, in binary heaps there is no gurantee between siblings so on any level there could
 * be a node that larger than siblings and vice versa(so no implied ordering between siblings).
 */

/** use cases
 * heaps are the best solution for implementing priority queue.
 */

/** implementation
 * an array could be used to store heaps, when inserting we use push method and then we bubble up.
 * to be able to bubble up any node we need to go from the child to the parent and vice versa:
 * to get children from parent index -> 2n+1 for left child and 2n+2 for right child
 * to get the parent index from a child -> (n/2)-1 rounding to floor.
 */

/** Performance
 * insertion -> BigO(log(n)) meaning that if we insert an item in a 16 items long heap, we only want to
 * compare 4 times (log16=4).
 * removal -> BigO(log(n))
 * best and worst case scenarios in the heaps are log(n).
 * search -> BigO(n) -> heaps aren't meant for searching.
 */

class MaxBinaryHeap {
  values: number[] = [];
  insert(value: number) {
    // push to the end of the array
    this.values.push(value);

    // bubble up the value so that the parent is always greater
    let idx = this.values.length - 1;
    const current = this.values[idx];

    while (idx > 0) {
      const parentIdx = Math.floor((idx - 1) / 2);
      const parent = this.values[parentIdx];
      if (current <= parent) break;
      this.values[idx] = parent;
      this.values[parentIdx] = current;
      idx = parentIdx;
    }
  }
  extractMax() {
    // remove the root node and return it
    let max = this.values[0];
    let lastNode = this.values.pop()!;
    // EDEGE CASE: if only one item left in the array don't re-assign it
    if (this.values.length > 0) {
      // set the last node to be the root.
      this.values[0] = lastNode;
      // bubble down the root so that the largest node is at the top
      this.#bubbleDown();
    }
    return max;
  }
  #bubbleDown() {
    let idx = 0;
    const newRootNode = this.values[0];
    const length = this.values.length;
    while (true) {
      let swap = null;
      const ltIndex = 2 * idx + 1;
      const rtIndex = 2 * idx + 2;
      let leftNode, rightNode;
      // so to make sure that indxes of right and left nodes are always bounded
      // we need to check if they are less than the length
      if (ltIndex < length) {
        leftNode = this.values[ltIndex];
        if (leftNode > newRootNode) {
          swap = ltIndex;
        }
      }
      if (rtIndex < length) {
        rightNode = this.values[rtIndex];
        // this code takes care of the case inwhich the swap is defined
        // but the rightNode is greater than it
        if (
          (!swap && rightNode > newRootNode) ||
          (swap && rightNode > leftNode!)
        ) {
          swap = rtIndex;
        }
      }
      if (!swap) break;
      this.values[idx] = this.values[swap];
      this.values[swap] = newRootNode;
      idx = swap;
    }
  }
}
const MBH = new MaxBinaryHeap();
MBH.insert(35);
MBH.insert(34);
MBH.insert(33);
MBH.insert(25);
MBH.insert(24);
MBH.insert(50);
MBH.extractMax();

// console.log(MBH.values);

// [50,34,35,25,24,33]
// [33,34,35,25,24]
// [35,34,33,25,24]

/** Priority queue
 * binary heaps can be used to implement a priority queue concept where each
 * item in the queue is assigned a priority level.
 * it's an abstract concept, we can use arrays, linked lists or heaps to implement it.
 * heaps are the most effiecient way in regard to the time complexity.
 * we can use max binary heap or min binary heap.
 */

/** use cases
 * emergency room in a hospital management system where patients are prioritized according to severity.
 * in unix systems where intialization of the processes happens according to the nice value.
 */

class Vertex5 {
  constructor(public value: unknown, public priority: number) {
    this.value = value;
    this.priority = priority;
  }
}
/**
 * this implementation uses minimum binary heap in which the lowest number is the heighest priority
 * but we can use maximum binary heap to do so but it's going to be the opposite logic.
 * in real world examples priority isn't the only thing to compare against, things like waiting time,
 * insertion Time and many other things could be taken into account when dequeuing.
 */
class PriorityQueue {
  values: Vertex5[] = [];
  enqueue(value: unknown, priority: number) {
    const node = new Vertex5(value, priority);
    this.values.push(node);
    let idx = this.values.length - 1;
    const current = this.values[idx];
    while (idx > 0) {
      const parentIdx = Math.floor((idx - 1) / 2);
      const parent = this.values[parentIdx];
      // reverse the logic of the max binary heap
      if (current.priority >= parent.priority) break;
      this.values[idx] = parent;
      this.values[parentIdx] = current;
      idx = parentIdx;
    }
  }

  dequeue() {
    let min = this.values[0];
    let lastNode = this.values.pop()!;
    if (this.values.length > 0) {
      this.values[0] = lastNode;
      this.#bubbleDown();
    }
    return min;
  }
  #bubbleDown() {
    let idx = 0;
    const newRootNode = this.values[0];
    const length = this.values.length;
    while (true) {
      let swap = null;
      const ltIndex = 2 * idx + 1;
      const rtIndex = 2 * idx + 2;
      let leftNode, rightNode;
      if (ltIndex < length) {
        leftNode = this.values[ltIndex];
        if (leftNode.priority < newRootNode.priority) {
          swap = ltIndex;
        }
      }
      if (rtIndex < length) {
        rightNode = this.values[rtIndex];
        if (
          (!swap && rightNode.priority < newRootNode.priority) ||
          (swap && rightNode.priority < leftNode?.priority!)
        ) {
          swap = rtIndex;
        }
      }
      if (!swap) break;
      this.values[idx] = this.values[swap];
      this.values[swap] = newRootNode;
      idx = swap;
    }
  }
}

const ER = new PriorityQueue();
ER.enqueue("head trauma", 0);
ER.enqueue("cough", 5);
ER.enqueue("gastroenteritis", 3);
console.log(ER.dequeue());
console.log(ER.dequeue());

// console.log(ER.values);
