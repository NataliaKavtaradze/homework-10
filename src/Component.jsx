import React from 'react'

const Component = () => {
    const handleclick = () =>{
        alert('Hello React!');
    }
  return (
    <div>
      <button onClick={handleclick}>Click me</button>
    </div>
  )
}

export default Component


