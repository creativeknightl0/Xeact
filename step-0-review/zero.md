const element = <h1 title="woo">Hell Nah</h1>; // element creation in jsx
const container = document.getElementById("root"); // takes the node having id as root from the DOM
ReactDOM.render(element, container); // renders the created element on the container which was the node from DOM

// converting the element (1st line) to pure js
