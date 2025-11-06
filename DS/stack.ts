/**
 * stack is a concept not a data structure on its own it sets rules that
 * applies the concept of LIFO which means the last item added
 * to the list will be the first to be popped out like a stack of books.
 * it can be implemented using arrays or linked lists.
 */

/**
 * stacks are used in js engine to handle the order of function calls.
 * it's also used in SPA such as react router to track visited routes.
 * they are useful in implementing undo/redo functionalities in many programs when clicking<ctrl + z>.
 */

/**
 * arrays are not efficient when it comes to mutating data as it requires re-indexing
 * this is so evident when it comes to shifting/unshifting however pushing/popping is better
 * as they don't require re-indexing.
 */

/**
 * singly linked list can be used to apply the LIFO concept. unlike arrays it's efficient
 * when it comes to shift/unshift as the time complexity will be constant because we don't
 * have to traverse the entire list instead it's always going to be the first item.
 * pop will be an issue in a singly linked list as the time complexity is linear.
 */

/**
 * BigO(1) can be achieved using push/pop on array OR
 * shift/unshift on singly linked list OR
 * push/pop on DLL
 */

/**
 * insertion -> BigO(1).
 * deletion -> BigO(1).
 * searching -> BigO(n) -> this is not important in terms of stacks
 * accessing -> BigO(n) -> this is not important in terms of stacks
 */

class Vertex2 {
  public next: null | Vertex2;
  constructor(public value: unknown) {
    this.value = value;
    this.next = null;
  }
}

class Stack {
  head: null | Vertex2;
  tail: null | Vertex2;
  size: number = 0;
  constructor() {
    this.head = null;
    this.tail = null;
  }
  // Note: it's named push but it behaves like unshift
  // adding to the beginning
  push(val: unknown) {
    const newNode = new Vertex2(val);
    if (!this.size) {
      this.head = newNode;
      this.tail = newNode;
    } else {
      const oldHead = this.head;
      if (oldHead) {
        this.head = newNode;
        this.head.next = oldHead;
      }
    }
    return ++this.size;
  }
  // Note: it's named pop but i behaves like shift
  pop() {
    if (!this.size) return undefined;
    let temp = this.head;
    if (this.size === 1) {
      this.head = null;
      this.tail = null;
    } else {
      if (this.head?.next) {
        this.head = this.head.next;
      }
    }
    this.size--;
    return temp?.value;
  }
}

const stack = new Stack();
console.log(stack.push("first"));
console.log(stack.push("second"));
console.log(stack.push("third"));
console.log(stack.pop());
console.log(stack.pop());
console.log(stack.pop());

console.log(stack);
