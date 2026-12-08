// const element = <h1 title="woo">Hell Nah</h1>;
// const element = React.createElement(
//     "h1",
//     {title: "woo"},
//     "Hell Nah"
// );
const element = {
    type: "h1",
    props: {
        title: "woo",
        children: "Hell Nah"
    }
}
const container = document.getElementById("root");
ReactDOM.render(element, container);