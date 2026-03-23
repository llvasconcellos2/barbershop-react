import React from "react";

export default class ClassComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      message: "Class Component",
    };
  }
  componentDidMount() {
    console.log("Component Mounted");
  }
  render() {
    return <h1>{this.state.message}</h1>;
  }
}
