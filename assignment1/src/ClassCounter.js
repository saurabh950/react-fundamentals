import React, {Component} from 'react';

class ClassCounter extends Component {
  constructor(props) {
    super(props);
    this.state = {
      count: 0
    };
  }

  increment = () => {
    this.setState({ count: this.state.count + 1 });
  };

  decrement = () => {
    if (this.state.count > 0) {
      this.setState({ count: this.state.count - 1 });
    }
  };

  render() {
    return (
      <div className="counter-container">
        <h2>Class Component</h2>
        <div className="counter-display">{this.state.count}</div>
        <div className="button-group">
          <button className="btn btn-increment" onClick={this.increment}>
            +
          </button>
          <button className="btn btn-decrement" onClick={this.decrement}>
            -
          </button>
        </div>
      </div>
    );
  }
}

export default ClassCounter;
