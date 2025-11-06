/**
 * a graph is a data structure that store set of nodes with connections
 * between them(edges).
 * a tree is a subtype of graph, but unlike graph which doesn't have an entry point
 * tree has a root node and also it only has one path to go from one node
 * to the other which is from parent to child.
 */

/** use cases
 * social network uses graphs to represent friendships and recommendation services.
 * google map uses graphs to select shortest path.
 */

/** Terms
 * Vertex -> is the node.
 * Edge -> is the connection.
 * undirected graph -> bi-directional edge connection which is how facebook handle friends.
 * directed graph -> uni-directional edge which is how instagram handle friends.
 * weighted graph -> a value is assigned to an edge which is useful to store distance of an edge in google maps.
 * unweighted graph -> a value is not assigned to an edge.
 */

/** How to store data in a graph?
 * first, we can use adjacency matrix which is created as two dimensional array
 * to store connections between each node and other nodes.
 * second, we can use an adjacency list which can represented either as a two dimensional
 * array or an object with the value set to an array of edges. using array is useful if
 * data is numeric this way we can store and access them based on index and each index
 * will resolve to an array of edges. an object is useful in textual data type.
 */

// in real world apps data are sparsed so adjacency list does make sense as it takes
// much less space than the matrix and it's easier to be traversed.

/**
 * graph terversal is very important in real world apps, for instance in facebook
 * they trverse a node(user)'s friends to see who is the closest friend of friends
 * so that facebook can recommend them to the user.
 * this might be useful as well in web crawlers or the shortest path problems such as
 * in google maps.
 */
class Graph {
  adjacencyList: { [key: string]: Array<string> };
  constructor() {
    this.adjacencyList = {};
  }
  addVertex(vertex: string) {
    // to prevent duplicates
    if (!this.adjacencyList[vertex]) {
      this.adjacencyList[vertex] = [];
    }
  }
  addEdge(vertex1: string, vertex2: string) {
    // undirected graph
    if (this.adjacencyList[vertex1]) {
      this.adjacencyList[vertex1].push(vertex2);
    } else {
      console.error(`${vertex1} doesn't exist on the graph!`);
      return;
    }
    if (this.adjacencyList[vertex2]) {
      this.adjacencyList[vertex2].push(vertex1);
    } else {
      console.error(`${vertex2} doesn't exist on the graph!`);
      return;
    }
  }
  removeEdge(vertex1: string, vertex2: string) {
    if (this.adjacencyList[vertex1]) {
      const filtered = this.adjacencyList[vertex1].filter((e) => e !== vertex2);
      this.adjacencyList[vertex1] = filtered;
    } else {
      console.error(`${vertex1} doesn't exist on the graph!`);
      return;
    }
    if (this.adjacencyList[vertex2]) {
      const filtered = this.adjacencyList[vertex2].filter((e) => e !== vertex1);
      this.adjacencyList[vertex2] = filtered;
    } else {
      console.error(`${vertex2} doesn't exist on the graph!`);
      return;
    }
  }
  removeVertex(vertex: string) {
    if (this.adjacencyList[vertex]) {
      this.adjacencyList[vertex].forEach((e) => {
        const filtered = this.adjacencyList[e].filter(
          (edge) => edge !== vertex
        );
        this.adjacencyList[e] = filtered;
      });
    } else {
      console.error(`${vertex} doesn't exist on the graph!`);
    }
    delete this.adjacencyList[vertex];
  }
  // start at any node and visit its neighbours
  // before visiting its siblings.
  DFRS(start: string) {
    // 1. recursive way of traversing a graph
    const data: { [key: string]: boolean } = {};
    const helper = (vertex: string) => {
      // base case
      if (!vertex) return null;
      data[vertex] = true;
      // loop over neighbours
      // check if it has been visited before
      // if not call the function recursively
      this.adjacencyList[vertex].forEach((v) => {
        if (!data[v]) {
          return helper(v);
        }
      });
    };
    helper(start);
    return Object.keys(data);
  }
  DFIS(start: string) {
    // 2. iterative way of traversing a graph
    const data: { [key: string]: boolean } = {};
    const stack: string[] = [];
    let currentVertex: string | undefined;
    stack.push(start);
    while (stack.length) {
      currentVertex = stack.pop();
      data[currentVertex as string] = true;
      this.adjacencyList[currentVertex as string].forEach((v) => {
        if (!data[v]) {
          stack.push(v);
        }
      });
    }
    return Object.keys(data);
  }
  // start at any node and visit its neighbours
  // before visiting the neighbours of neighbours.
  BFS(start: string) {
    const data: { [key: string]: boolean } = {};
    const queue: string[] = [];
    let currentVertex: string | undefined;
    queue.push(start);
    while (queue.length) {
      currentVertex = queue.shift();
      data[currentVertex as string] = true;
      this.adjacencyList[currentVertex as string].forEach((v) => {
        if (!data[v]) {
          queue.push(v);
        }
      });
    }
    return Object.keys(data);
  }
}

const graph = new Graph();
graph.addVertex("tokyo");
graph.addVertex("istanbul");
graph.addVertex("rome");
graph.addEdge("istanbul", "rome");
graph.addEdge("tokyo", "rome");

graph.removeEdge("istanbul", "cairo");
graph.removeEdge("istanbul", "rome");
graph.removeVertex("rome");
console.log(graph.adjacencyList);
