import './App.css';

import React, { Component } from 'react'
import Navbar from './components/Navbar';
import News from './components/News';

export default class App extends Component {
  // a = "Anzila"
  render() {
    return (
      // <div>hello there, this is {this.a} </div>
      <div>
        <Navbar />
        <News />
      </div>
    )
  }
}

