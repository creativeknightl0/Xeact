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

// 4. one more place left to replace is ReactDOM.render line
// render is where React changes the DOM

// first we will create a node using the element type, in this case h1
const node = document.createElement(element.type);

// then we assign all the element props to the node - here it's just the title
node['title'] = element.props.title;

// next we create the nodes for the children - here we have a string as a child so we create a text node
// using textNode instead of innerText will allow us to treat all elements in the same way later
const text = document.createTextNode('');
text['nodeValue'] = element.props.children;

// 5. Now we will append the text inside the h1 node and h1 node to container (root node taken from the DOM)
node.append(text);
container.append(node);

// 6. Final code after transitioned to JS from JSX or React code