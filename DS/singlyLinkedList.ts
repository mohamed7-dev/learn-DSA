/**
 * linked list could be considered an array but optimized for inserting and deleting
 * although the array is good at accessing a value by index, it's no proficient when it
 * comes to inserting and deleting as this requires all the items to be re-indexed.
 * that is where the linked list realy shines since linked list is not based on indexing
 * the items instead each item in the list will be a node which contains two props, a value
 * and a next the next prop points to other node and so on. so if we need to access a value
 * we need to go through all the list from the beginning and this is not proficient however
 * when it comes to inseting and deleting we only need to update the pointer and that's it.
 */

/**
 * singly linked list is named singly because each node points only to the node after.
 * the tail and the head will point to null by default.
 * the tail always points to null.
 */

/**
 * insertion -> BigO(1)
 * deletion -> if first time BigO(1). on average BigO(n)
 * searching -> BigO(n)
 * accessing -> BigO(n)
 */

class Vertex {
  public value: unknown;
  public next: null | Vertex;
  constructor(val: unknown) {
    this.value = val;
    this.next = null;
  }
}

class SinglyLinkedList {
  public head: null | Vertex;
  public tail: null | Vertex;
  public length: number;
  constructor() {
    this.head = null;
    this.tail = null;
    this.length = 0;
  }

  // pushing new value to the end of the list
  push(val: unknown) {
    // adding to the end means we always update the current tail to
    // point to the new node and set the new node to be the new tail.
    const newNode = new Vertex(val);
    // handle the edge case when the value is the first node
    if (!this.head && !this.tail) {
      this.head = newNode;
      this.tail = this.head;
    } else {
      if (this.tail) {
        this.tail.next = newNode;
      }
      this.tail = newNode;
    }
    this.length++;
    // return the list
    return this;
  }
  // remove the last item
  pop() {
    // we need to find the item just before the tail to set next to null.
    // so we need to traverse the list from the head
    if (!this.head) return undefined;
    //  we need to variables one for the current node
    // and the other for the newTail which will lag behind the current variable.
    let current = this.head;
    let newTail = current;
    while (current.next) {
      // the newTail will be the node of current (lag)
      newTail = current;
      // the current will be the next node (1 node before)
      current = current.next;
    }
    this.length--;
    this.tail = newTail;
    this.tail.next = null;
    // handle the edge case when popping the last item
    if (this.length === 0) {
      this.head = null;
      this.tail = null;
    }
    // the current is the value popped out (old tail)
    return current;
  }
  // remove the first item
  shift() {
    if (!this.head) return undefined;
    let oldHead = this.head;
    // update head to be the next Node of the oldHead
    this.head = oldHead.next;
    this.length--;
    // handle the edge case when we don't have items
    // the tail needs to be null
    if (this.length === 0) {
      this.tail = null;
    }
    return oldHead;
  }
  // add a new item to the beginning
  unshift(val: unknown) {
    const newNode = new Vertex(val);
    // if the list is empty set the new node as the head and the tail
    if (!this.head) {
      this.head = newNode;
      this.tail = newNode;
    } else {
      // set the newNode next to point to the oldHead
      newNode.next = this.head;
      // update the head
      this.head = newNode;
    }
    this.length++;
    return this;
  }
  // get Node at specific position
  get(index: number) {
    // we need to traverse the list starting from the head until we find the Node
    // at the index, this is not as easy as doing it in an array so we need to
    // create a counter to track the number of iterations.
    if (index < 0 || index >= this.length) return null;
    let counter = 0;
    let current = this.head;
    while (counter !== index) {
      if (current) {
        current = current.next;
        counter++;
      }
    }
    return current;
  }
  // change the value of a specifc Node
  set(index: number, val: unknown) {
    const node = this.get(index);
    if (node) {
      node.value = val;
      return true;
    }
    return false;
  }
  // insert value at a specific position
  insert(index: number, val: unknown) {
    // inserting at 0 or after the last item is allowed
    if (index < 0 || index > this.length) return false;
    if (index === 0) return !!this.unshift(val);
    if (index === this.length) return !!this.push(val);
    // get the Node just before the Node at the index
    const prev = this.get(index - 1);
    if (!prev) return false;
    const newNode = new Vertex(val);
    // update previous Node to point to the new Node
    // so we need to retain the old connection with the next
    const prevNext = prev.next;
    prev.next = newNode;
    newNode.next = prevNext;
    this.length++;
    return true;
  }
  // remove a specific Node
  remove(index: number) {
    // removing at 0 or after length-1 is allowed
    if (index < 0 || index >= this.length) return false;
    if (index === 0) return !!this.shift();
    if (index === this.length - 1) return !!this.pop();
    // get the Node before the one to be removed
    const prev = this.get(index - 1);
    if (!prev) return false;
    const toBeRemoved = prev.next;
    if (prev && toBeRemoved) {
      prev.next = toBeRemoved.next;
    }
    this.length--;
    return toBeRemoved;
  }
  // reverse the list
  reverse() {
    // we need to keep tracking of three pieces of info
    // 1. the current -> which is the Node in the current iteration.
    // 2. the currentNext -> which is the next of the Node in the current iteration.
    // 3. the previousNode -> which is the Node from the previous iteration
    let current = this.head;
    let prev = null;
    let next = null;
    // first, reverse the head and the tail
    this.head = this.tail;
    this.tail = current;
    while (current) {
      // the next variable should be set to the current Node's next
      next = current.next;
      // the current Node's next points to the prev
      current.next = prev;
      // update the previous to be the current Node
      prev = current;
      // update the current to be next
      current = next;
    }
    return this;
  }
}

const list = new SinglyLinkedList();
list.push("ali");
list.push("mohamed");
list.push("ahmed");
console.log("old list", list);
console.log(list.reverse());
console.log("new list", list);
