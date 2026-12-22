import React, { Component } from 'react';
import './helloWorld.css';

class HelloWorld extends Component {
  constructor(props) {
    super(props);
    this.state = { greeting: 'Hello', counter: 0 };
    this.french = this.french.bind(this);
    this.addOne = this.addOne.bind(this);
  }

  addOne() {
    this.setState((prevState) => ({ counter: prevState.counter + 1 }));
  }

  french() {
    this.setState({ greeting: 'Bonjour' });
  }

  render() {
    return (
      <div className="HelloWorld">
        {this.state.greeting} {this.props.name}
        <br />
        <button onClick={this.french}>Frenchy</button>
        <button onClick={this.addOne}>{this.state.counter} </button>
      </div>
    );
  }
}

export default HelloWorld;
