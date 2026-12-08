// 1. React app with just 3 lines
const element = <h1 title="woo">Hell Nah</h1>; // element creation in jsx
const container = document.getElementById("root"); // takes the node having id as root from the DOM
ReactDOM.render(element, container); // renders the created element on the container which was the node from DOM

// 2. Converting the element (1st line) from jsx to js
// The JSX code is converted to JS via Babel. The transformation process is simple, by replacing the code inside the tag with a call to createElement - passing the tag name, the props and the children as parameters
const element = React.createElement(
    "h1",
    {title: "woo"},
    "Hell Nah"
);

// 3. Now the React.createElement creates an object from the arguments given
// Other than above it does some validations and that's all - so we can replace the function call with React.createElement's output
const element = {
    type: "h1",
    props: {
        title: "woo",
        children: "Hell Nah"
    }
}

// And this is what an element is - an object with two primary properties: type and props
// The type is a string that specifies the type of the DOM node we want to create, it's the tagName we pass to document.createElement when we want to create an HTML element.

// props is another object, it has all the keys and values from the JSX attributes. It also has a special property: children

// children in this case is a string, but it's usually an array with more elements. That's why elements are also trees.