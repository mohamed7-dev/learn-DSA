/**
 * doubly linked list is similar to the singly linked list
 * the only difference is that in DLL each node will hold a reference
 * to the next and previous nodes. this is useful for something like
 * popping the last item as now we don't have to traverse the entire list
 * to reach the last item, instead get the prev node referenced in the tail.
 */

/**
 * one of the drawbacks of DLL is the memory consumption.
 */

/**
 * insertion -> BigO(1)
 * deletion -> if first time BigO(1)
 * searching -> BigO(n) -> if optimized it can be n/2
 * accessing -> BigO(n) -> //
 */

class Vertex1 {
  public value: unknown;
  public next: null | Vertex1;
  public previous: null | Vertex1;
  constructor(value: unknown) {
    this.value = value;
    this.next = null;
    this.previous = null;
  }
}

class DoublyLinkedList {
  head: null | Vertex1;
  tail: null | Vertex1;
  length: number;
  constructor() {
    this.head = null;
    this.tail = null;
    this.length = 0;
  }
  push(val: unknown) {
    const newNode = new Vertex1(val);
    if (!this.head && !this.tail) {
      this.head = newNode;
      this.tail = newNode;
    } else {
      if (this.tail) {
        // previous points to the old tail
        newNode.previous = this.tail;
        // the old tail points to the new Node
        this.tail.next = newNode;
        this.tail = newNode;
      }
    }
    this.length++;
    return this;
  }
  pop() {
    if (!this.head && !this.tail) return undefined;
    if (this.length === 1) {
      this.head = null;
      this.tail = null;
    } else {
      // access the tail.previous and make it the new tail
      const oldTail = this.tail;
      const newTail = oldTail?.previous;
      if (this.tail && oldTail && newTail) {
        this.tail = newTail;
        // cipher the connection with the old tail
        this.tail.next = null;
        // cipher the connection with the new tail
        oldTail.previous = null;
      }
      return oldTail;
    }
    this.length--;
  }
  shift() {
    if (!this.head && !this.tail) return undefined;
    if (this.length === 1) {
      this.head = null;
      this.tail = null;
    } else {
      const oldHead = this.head;
      const newHead = this.head?.next;
      if (oldHead && newHead) {
        // cipher the connection with the new head
        newHead.previous = null;
        // cipher the connection with the old head
        oldHead.next = null;
        this.head = newHead;
      }
      return oldHead;
    }
    this.length--;
  }
  unshift(val: unknown) {
    const newNode = new Vertex1(val);
    if (!this.head && !this.tail) {
      this.head = newNode;
      this.tail = newNode;
    } else {
      const oldHead = this.head as Vertex1;
      newNode.next = oldHead;
      oldHead.previous = newNode;
      this.head = newNode;
    }
    this.length++;
    return this;
  }
  get(index: number) {
    if (index < 0 || index > this.length) return undefined;
    const mid = Math.round(this.length / 2);
    if (index <= mid) {
      // if the index is before the mid search from the beginning
      let counter = 0;
      let item = this.head as Vertex1;
      while (index !== counter) {
        item = item.next as Vertex1;
        counter++;
      }
      console.log("Search from the beginning");
      return item;
    } else {
      // if the index is after the mid search from the end
      let counter = this.length - 1;
      let item = this.tail as Vertex1;
      while (index !== counter) {
        item = item.previous as Vertex1;
        counter--;
      }
      console.log("Search from the end");
      return item;
    }
  }

  set(val: unknown, index: number) {
    const foundNode = this.get(index);
    if (foundNode) {
      foundNode.value = val;
      return true;
    }
    return false;
  }
  insert(value: unknown, index: number) {
    if (index < 0 || index > this.length) return false;

    if (index === this.length) {
      return !!this.push(value);
    }
    if (index === 0) {
      return !!this.unshift(value);
    }
    const nodeBefore = this.get(index - 1);
    const nodeAfter = nodeBefore?.next;
    const newNode = new Vertex1(value);
    if (nodeBefore && nodeAfter) {
      // connection on left side
      nodeBefore.next = newNode;
      newNode.previous = nodeBefore;
      // connection on right side
      newNode.next = nodeAfter;
      nodeAfter.previous = newNode;
    }
    this.length++;
    return true;
  }
  remove(index: number) {
    if (index < 0 || index > this.length) return false;
    if (index === 0) {
      return this.shift();
    }
    if (index === this.length - 1) {
      return this.pop();
    }
    const foundNode = this.get(index);
    const nodeBefore = foundNode?.previous;
    const nodeAfter = foundNode?.next;
    if (nodeAfter && nodeBefore) {
      // adjust the links
      nodeBefore.next = nodeAfter;
      nodeAfter.previous = nodeBefore;
      // break the link
      foundNode.previous = null;
      foundNode.next = null;
    }
    this.length--;
    return foundNode;
  }
}

const dll = new DoublyLinkedList();
console.log(dll.push(100));
console.log(dll.push(101));
console.log(dll.push(102));
console.log(dll.push(103));
console.log(dll.push(104));
console.log(dll.push(105));
console.log(dll.push(106));
console.log(dll.push(107));
console.log(dll.remove(1));
console.log(dll);
