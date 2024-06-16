# Node.js and JavaScript: A Comprehensive Overview

## Table of Contents
- [Difference between JavaScript and Node.js](#difference-between-javascript-and-nodejs)
- [Installing Node.js](#installing-nodejs)
- [Accessing the DOM in JavaScript](#accessing-the-dom-in-javascript)
- [Viewing the DOM Tree Without JavaScript](#viewing-the-dom-tree-without-javascript)
- [REPL in Node.js](#repl-in-nodejs)
- [Template Strings in JavaScript](#template-strings-in-javascript)
- [Troubleshooting `__dirname` in Node.js](#troubleshooting-__dirname-in-nodejs)
- [Using `module` in Node.js](#using-module-in-nodejs)
- [Creating and Removing Git Aliases](#creating-and-removing-git-aliases)
- [JavaScript and Vanilla JavaScript](#javascript-and-vanilla-javascript)
- [JavaScript Engine in Node.js](#javascript-engine-in-nodejs)

## Difference between JavaScript and Node.js

### JavaScript
- **Definition**: A high-level, interpreted scripting language that conforms to the ECMAScript specification.
- **Usage**: Primarily used on the client side (in browsers) to create dynamic and interactive web pages.
- **Environment**: Runs in web browsers.

### Node.js
- **Definition**: A JavaScript runtime built on Chrome's V8 JavaScript engine.
- **Usage**: Used for server-side scripting to build scalable network applications.
- **Environment**: Runs on the server, outside of the browser.
- **Features**:
  - Non-blocking, event-driven architecture.
  - Built-in modules for file system, HTTP requests, etc.
  - Package management with npm.

## Installing Node.js
Node.js needs to be installed to run JavaScript on the server. You can download and install it from [Node.js official website](https://nodejs.org).

## Accessing the DOM in JavaScript
JavaScript in the browser can access the DOM (Document Object Model) through the browser's APIs, which provide methods to interact with and manipulate the HTML content of a webpage.

## Viewing the DOM Tree Without JavaScript
You can view the DOM tree in modern browsers using the built-in developer tools (usually accessible via `F12` or right-clicking on a webpage and selecting "Inspect").

## REPL in Node.js
- **Definition**: REPL stands for Read-Eval-Print Loop.
- **Usage**: It is an interactive environment that reads user input, evaluates the input, prints the result, and loops back for more input.
- **Example**: Run `node` in your terminal to start the REPL.

## Template Strings in JavaScript
- **Usage**: Template strings (or template literals) allow for easier string interpolation and multi-line strings.
- **Syntax**: Backticks (\`) are used instead of quotes, and placeholders are denoted by `${}`.

```javascript
const name = 'John';
console.log(`Hello, ${name}!`);
```

## Troubleshooting `__dirname` in Node.js

If `__dirname` is not showing the path:

* Ensure you are running a script file, not in the REPL.
* Verify your script is saved and properly executed with `node filename.js`.

### Example Script

```javascript
const amount = 12;

if (amount < 10) {
    console.log('small number');
} else {
    console.log('The number is small');
}

console.log('This is not my first Node.js code that I have written');
console.log("This is a new console log");
console.log(__dirname);
```

