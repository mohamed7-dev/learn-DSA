/**
 * queue is a concept not a data structure on its own. it sets rules that
 * applies the concept of FIFO which means the first item added
 * to the list will be the first to be removed like a printing queue.
 * it can be implemented using arrays or linked lists.
 */

/**
 * if performance is a concern, arrays are not efficient when it comes to
 * mutating data as it requires re-indexing
 * this is so evident when it comes to shifting/unshifting.
 */

/**
 * linked lists can be used to apply the queue concept by adding to the end
 * and removing from the beginning.
 * it gives us the BigO(1) when enqueue or dequeue.
 */

/**
 * insertion -> BigO(1).
 * deletion -> BigO(1).
 * searching -> BigO(n) -> this is not important in terms of queues
 * accessing -> BigO(n) -> this is not important in terms of queues
 */

class Vertex3 {
  public next: null | Vertex3;
  constructor(public value: unknown) {
    this.value = value;
    this.next = null;
  }
}

class Queue {
  head: null | Vertex3;
  tail: null | Vertex3;
  size: number = 0;
  constructor() {
    this.head = null;
    this.tail = null;
  }
  enqueue(value: unknown) {
    const newNode = new Vertex3(value);
    if (this.size === 0) {
      this.head = newNode;
      this.tail = newNode;
    } else {
      if (this.tail) {
        this.tail.next = newNode;
        this.tail = newNode;
      }
    }
    return ++this.size;
  }
  dequeue() {
    if (!this.size) return null;
    // if size is 1 the head and the tail are equal
    if (this.size === 1) {
      this.tail = null;
    }
    const oldHead = this.head;
    if (this.head) {
      this.head = this.head.next;
    }
    this.size--;
    return oldHead?.value;
  }
}
const q = new Queue();
console.log(q.enqueue("first"));
console.log(q.enqueue("second"));
console.log(q.enqueue("third"));
console.log(q.dequeue());
console.log(q.dequeue());
console.log(q.dequeue());
console.log(q);
