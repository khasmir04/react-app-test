import React from 'react'

class Footer extends React.Component {
  constructor(props) {
    super(props);
    this.item = []
    this.state = { counter: 3 };
  }
  render() {
    return (
      <>
        <h2>Value {this.props.title} {this.state.counter}</h2>
        {
          this.props.item.map((item) => (<div>{item.title}</div>))
        }
      </>);
  }
}

export default Footer
