import { Component } from 'react';

class CounterClass extends Component {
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
    if (this.state.count !== 0) {
      this.setState({ count: this.state.count - 1 });
    }
  };

  render() {
    return (
      <div className="classcomponent">
        <div className='counter-inner'>
          <h2>This is class based counter</h2>
          <h3 className='counter-display'>{this.state.count}</h3>
          <div className='counter-buttons'>
            <button onClick={this.increment}>+</button>
            <button onClick={this.decrement}>-</button>
          </div>
        </div>
      </div>
    );
  }
}

export default CounterClass;