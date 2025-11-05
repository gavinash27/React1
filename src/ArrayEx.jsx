import React from 'react'

const ArrayEx = () => {
    const arr1 = [10,20,30,40,50]
    console.log(arr1)
    console.log("Array elements using for-of:")
    for(let x of arr1){
        console.log(x)
    }
    console.log("Array elements using for-in:")
    for(let x in arr1){
        console.log(arr1[x])
    }
  return (
    <div>
        <h3>Array Elements using direct arr1:</h3>
      {arr1}
      <h2>Array elements using map():</h2>
      <ul>
        {arr1.map((x) => (<li key={x} style={{listStyleType:"none"}}>{x}</li>))}
        </ul>
    </div>
  )
}


export default ArrayEx
