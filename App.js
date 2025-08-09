// const heading=React.createElement("h1",{id:"heading"},"Hello World From React!!");
// const heading2=React.createElement("h1",{id:"heading2"},"Hello World From React!!");
// console.log(heading)
// const root=ReactDOM.createRoot(document.getElementById("root"))
// root.render(heading)
// root is the place all the react code will run

// <div id="parent">
//   <div id="child">

//       <h1> I am h1 tag </h1>
//   </div>
//</div>

// const parent=React.createElement("div",{id:"parent"},React.createElement("div",{id:"child"},React.createElement("div",{id:"child2"},React.createElement("h1",{id:"h1"},"Heyy I am H1 tag,i am came up via object coverted into heading  and this  tag are  put up on dom "))));
// const root=ReactDOM.createRoot(document.getElementById("root"));
// root.render(parent);

// <div id="parent">
//   <div id="child">
//  with siblings
//       <h1> I am h1 tag </h1>
//       <h2> I am h2 tag </h2>
//   </div>
//</div>

// dom tree with siblings
// const parent=React.createElement(
//     "div",
//     {id:"parent"},
//     React.createElement(
//         "div",
//         {id:"child"},
//         [React.createElement("h1",{id:"h1"}," I am h1 tag"),React.createElement("h2",{id:"h2"},"I am h2 tag")]
//     )
// )
// const root=ReactDOM.createRoot(document.getElementById("root"));
// root.render(parent)

// <div id="parent">
//     <div id="child">
//  with siblings
//        <h1> I am h1 tag </h1>
//        <h2> I am h2 tag </h2>
//     </div>
//    <div id="child2">
//      with siblings
//     <h1> I am h1 tag </h1>
//     <h2> I am h2 tag </h2>
//    </div>

//     <div id="child3">
//  with siblings
//        <h1> I am h1 tag </h1>
//        <h2> I am h2 tag </h2>
//     </div>
//    <div id="child4">
//      with siblings
//     <h1> I am h1 tag </h1>
//     <h2> I am h2 tag </h2>
//    </div>
//</div>

const parent = React.createElement(
  "div",
  { id: "parent" },
  React.createElement("div", { id: "child" }, [
    React.createElement("h1", { id: "h1" }, "I am h1 tag"),
    React.createElement("h2", { id: "h2" }, "I am h2 tag from child"),
  ]),

  React.createElement("div", { id: "child2" }, [
    React.createElement("h1", { id: "h1" }, "I am h1 tag"),
    React.createElement("h2", { id: "h2" }, "I am h2 tag from child1"),
  ]),

  React.createElement("div", { id: "child3" }, [
    React.createElement("h1", { id: "h1" }, "I am h1 tag"),
    React.createElement("h2", { id: "h2" }, "I am h2 tag from child2"),
  ])
);

const root = ReactDOM.createRoot(document.getElementById("root1"));
root.render(parent);
