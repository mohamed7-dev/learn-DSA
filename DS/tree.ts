/**
 * Tree is a ds which stores data in a parent child relationship.
 * trees are not linear, this makes it more difficult when traversing in
 * comparison to lists so always think before using tree as data could be
 * presented linearily in lists.
 */

/** what qualifies a tree?
 * tree must have a single root node.
 * child can't point to the parent.
 * sibling nodes can't point to each other.
 */

/** Terminology
 * Root -> the top node in a tree.
 * child -> a node which is directly connected to another node when
 * moving away from the root.
 * parent -> the converce notion of the child.
 * siblings -> nodes that share a common parent.
 * leaf -> a node with no children.
 * edge -> the connection between nodes.
 */

/** Use cases
 * HTML DOM
 * file system folder's structure
 * network routing
 * JSON
 * abstract syntax tree
 */

// Binary Trees And Binary Search Tree

/**
 * Binary tree is a variant of a tree that constraints
 * each node to have only two child nodes.
 */

/**
 * BST is a variant of a BT which places each item in a specific
 * place or order so that all items on the right are greater than
 * the parent node and vice versa on the left.
 * this ensures that each time we check, we cut half of the items.
 */

/** BigO of insertion and searching
 * the time complexity of BST is BigO(log n) which means that if we have 8 items
 * the steps required for searching the tree is <log base 2 of 8 which is 3>
 * the benefit of the BST is when the tree size doubles the steps required only increases by 1.
 * the only drawback of the BST is when data is stored in a uni-sided tree. the solution is to
 * either change data structure to DLL or pick another root in the tree.
 */

class Vertex4 {
  public right: null | Vertex4;
  public left: null | Vertex4;
  constructor(public value: string | number) {
    this.value = value;
    this.right = null;
    this.left = null;
  }
}

class BST {
  root: null | Vertex4;
  constructor() {
    this.root = null;
  }
  insert(value: string | number) {
    const newNode = new Vertex4(value);
    if (!this.root) {
      this.root = newNode;
    } else {
      let current = this.root;
      let done = false;
      while (!done) {
        if (value > current.value) {
          // insert into the right of the parent node
          if (!current.right) {
            current.right = newNode;
            done = true;
          } else {
            current = current.right;
          }
        } else if (value < current.value) {
          // insert into the left of the parent node
          if (!current.left) {
            current.left = newNode;
            done = true;
          } else {
            current = current.left;
          }
        } else {
          // return error message
          return new Error(`${value} already exists in the tree.`);
        }
      }
    }

    return this;
  }

  contains(value: string | number) {
    if (!this.root) return false;
    let current = this.root;
    let done = false;
    while (current && !done) {
      if (value > current.value) {
        if (!current.right) {
          done = true;
        } else {
          current = current.right;
        }
      } else if (value < current.value) {
        if (!current.left) {
          done = true;
        } else {
          current = current.left;
        }
      } else {
        return true;
      }
    }
    return false;
  }

  find(value: string | number) {
    if (!this.root) return false;
    let current: Vertex4 | null = this.root;
    let done = false;
    while (current && !done) {
      if (value > current.value) {
        // if node is not there, it means it doesn't exist
        if (!current.right) {
          current = null;
        } else {
          current = current.right;
        }
      } else if (value < current.value) {
        if (!current.left) {
          current = null;
        } else {
          current = current.left;
        }
      } else {
        done = true;
      }
    }
    if (!current) return undefined;
    return current;
  }

  // searching tree horizontally before going vertically
  // visit left first then the right
  // breadth before depth
  // this is not useful if the tree is too wide
  // as this increases the space complexity.
  BFS() {
    let node = this.root as Vertex4;
    let queue: Vertex4[] = [];
    let data: Array<number | string> = [];
    // statrt by adding root node to the queue
    queue.push(node);
    // keep looping over the items in the queue
    while (queue.length) {
      // add first item in the queue to the data
      node = queue.shift()!;
      data.push(node.value);
      // add children of the current node to the queue
      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }
    return data;
  }
  // we start at the root node
  // adding it to the array
  // then each node we visit, we add it to the array
  DFSPreOrder() {
    const data: Array<unknown> = [];
    const traverse = (node: Vertex4 | null) => {
      if (!node) return undefined;
      data.push(node.value);
      if (node.left) traverse(node.left);
      if (node.right) traverse(node.right);
    };
    traverse(this.root ? this.root : null);
    return data;
  }
  // we start at the root
  // the parent node gets added to the array after children
  // so we expect the root node to be in the end of the array.
  DFSPostOrder() {
    const data: Array<unknown> = [];
    const traverse = (node: Vertex4 | null) => {
      if (!node) return undefined;
      if (node.left) traverse(node.left);
      if (node.right) traverse(node.right);
      data.push(node.value);
    };
    traverse(this.root ? this.root : null);
    return data;
  }
  // we start at the root
  // items gets added to the array in order
  DFSInOrder() {
    const data: Array<unknown> = [];
    const traverse = (node: Vertex4 | null) => {
      if (!node) return undefined;
      if (node.left) traverse(node.left);
      data.push(node.value);
      if (node.right) traverse(node.right);
    };
    traverse(this.root ? this.root : null);
    return data;
  }
}

const bst = new BST();
console.log(bst.insert(10));
console.log(bst.insert(15));
console.log(bst.insert(5));
console.log(bst.insert(20));
console.log(bst.insert(17));
console.log(bst.insert(7));
console.log(bst.contains(10));
console.log(bst.contains(100));
console.log(bst.DFSInOrder());

const bst1 = new BST();
// console.log(bst1.insert("h"));
// console.log(bst1.insert("a"));
// console.log(bst1.insert("m"));
// console.log(bst1.contains("a"));
// console.log(bst1.find("l"));
