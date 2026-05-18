import React from 'react'

export default function LiftingStateComponent() {
    const [amount, setAmount] = useState(0);
  return (
    <div>
      
    </div>
  )
}

function ChildrenA(setAmount: (amount) => setAmount){
  return(
    <button onClick={setAmount}>
        Update amount
    </button>
  )
}

function ChildrenB(amount:number){
    return(
        <h1>Here is the update amount</h1>
    )
}
