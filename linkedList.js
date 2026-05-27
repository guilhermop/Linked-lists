class Node {
  constructor(value = null, nextNode = null) {
    this.value = value;
    this.nextNode = nextNode;
  }
}

class LinkedList {
  #head = null;
  #size = 0;

  // Add a new node to the end of the list
  append(value) {
    const newNode = new Node(value);
    if (this.#head === null) {
      this.#head = newNode;
    } else {
      let current = this.#head;
      while (current.nextNode !== null) {
        current = current.nextNode;
      }
      current.nextNode = newNode;
    }
    this.#size++;
  }

  // Add a new node to the start of the list
  prepend(value) {
    this.#head = new Node(value, this.#head);
    this.#size++;
  }

  // Return the total number of nodes
  size() {
    return this.#size;
  }

  // Return the value of the first node (undefined if empty)
  head() {
    return this.#head?.value;
  }

  // Return the value of the last node (undefined if empty)
  tail() {
    if (this.#head === null) return undefined;
    let current = this.#head;
    while (current.nextNode !== null) {
      current = current.nextNode;
    }
    return current.value;
  }

  // Return the value at the given index (undefined if out of bounds)
  at(index) {
    if (index < 0 || index >= this.#size) return undefined;
    let current = this.#head;
    for (let i = 0; i < index; i++) {
      current = current.nextNode;
    }
    return current.value;
  }

  // Remove the head node and return its value (undefined if empty)
  pop() {
    if (this.#head === null) return undefined;
    const value = this.#head.value;
    this.#head = this.#head.nextNode;
    this.#size--;
    return value;
  }

  // Return true if the value exists in the list
  contains(value) {
    let current = this.#head;
    while (current !== null) {
      if (current.value === value) return true;
      current = current.nextNode;
    }
    return false;
  }

  // Return the index of the first node with the given value, or -1
  findIndex(value) {
    let current = this.#head;
    let index = 0;
    while (current !== null) {
      if (current.value === value) return index;
      current = current.nextNode;
      index++;
    }
    return -1;
  }

  // Return the list as a string: ( val ) -> ( val ) -> null
  toString() {
    let result = "";
    let current = this.#head;
    while (current !== null) {
      result += `( ${current.value} ) -> `;
      current = current.nextNode;
    }
    return result + (this.#head !== null ? "null" : "");
  }

  // Extra credit: insert nodes with given values at the given index
  insertAt(index, ...values) {
    if (index < 0 || index > this.#size) {
      throw new RangeError(
        `Index ${index} is out of bounds for list of size ${this.#size}.`
      );
    }

    // Build a mini-chain from the values (right to left for efficiency)
    let chain = null;
    for (let i = values.length - 1; i >= 0; i--) {
      chain = new Node(values[i], chain);
    }

    if (index === 0) {
      // Find the tail of the new chain and attach the old head
      let chainTail = chain;
      while (chainTail.nextNode !== null) chainTail = chainTail.nextNode;
      chainTail.nextNode = this.#head;
      this.#head = chain;
    } else {
      let prev = this.#head;
      for (let i = 0; i < index - 1; i++) {
        prev = prev.nextNode;
      }
      // Attach the rest of the list to the chain's tail
      let chainTail = chain;
      while (chainTail.nextNode !== null) chainTail = chainTail.nextNode;
      chainTail.nextNode = prev.nextNode;
      prev.nextNode = chain;
    }

    this.#size += values.length;
  }

  // Extra credit: remove the node at the given index
  removeAt(index) {
    if (index < 0 || index >= this.#size) {
      throw new RangeError(
        `Index ${index} is out of bounds for list of size ${this.#size}.`
      );
    }

    let removedValue;
    if (index === 0) {
      removedValue = this.#head.value;
      this.#head = this.#head.nextNode;
    } else {
      let prev = this.#head;
      for (let i = 0; i < index - 1; i++) {
        prev = prev.nextNode;
      }
      removedValue = prev.nextNode.value;
      prev.nextNode = prev.nextNode.nextNode;
    }

    this.#size--;
    return removedValue;
  }
}

export { LinkedList, Node };
