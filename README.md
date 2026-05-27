# Linked List

A JavaScript implementation of a singly linked list, built as part of [The Odin Project](https://www.theodinproject.com/lessons/javascript-linked-lists) curriculum.

## Project structure

```
linked-list-project/
├── linkedList.js   # LinkedList and Node class definitions
├── main.js         # Test cases and usage examples
└── package.json    # Project config (enables ES6 modules)
```

## How it works

The list is made up of two classes.

**`Node`** — a single container holding a `value` and a `nextNode` pointer (defaults to `null`). Nodes know nothing about the list — they only know what comes after them.

**`LinkedList`** — manages the chain of nodes. It tracks `#head` (the first node) and `#size` (the total count) as private fields.

## Key concepts

- **O(1)** — `prepend` and `head()` are instant since they access the head directly.
- **O(n)** — `append`, `tail()`, `at()`, `contains()`, `findIndex()`, and `toString()` all require walking the list from the head.
- There is no backwards traversal — the list is singly linked.
- Private fields (`#head`, `#size`) prevent direct external mutation.
