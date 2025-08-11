import { useState } from "react"

import './App.css'

function App() {
  const [height,setHeight]=useState("");
  const [weight,setWeight]=useState("");
  const [bmi,setBmi]=useState(null);
  const [bmiStatus,setBmiStatus]=useState("");
  const [errorMessage,setErrorMessage]=useState("");

  const CalculateBmi =()=>{
    const isValidHeight =/^\d+$/.test(height);
    const isValidWeight =/^\d+$/.test(height);

     if(isValidHeight && isValidWeight){
      const heightInMeters =height/100;
      const bmiValue = weight/(heightInMeters*heightInMeters);
      setBmi(bmiValue.toFixed(2));
      if(bmiValue <18.5){
        setBmiStatus("Underweight ");
      }else if (bmiValue >= 18.5 && bmiValue <24.9){
        setBmiStatus("Normalweight");
      }else if (bmiValue >=  25 && bmiValue <29.9){
        setBmiStatus("Overweight");
      }else{
        setBmiStatus("obese")
      }
      setErrorMessage("");
     }else{
      setBmi(null);
      setBmiStatus("");
      setErrorMessage("Please enter valid numeric values for height and weight.");
     }
  }
const  ClearAll=()=>{
  setHeight("");
  setWeight("");
   setBmi(null);
      setBmiStatus("");
}

  return (
    <section className='bg-gray-600 min-h-screen flex items-center justify-center '>
      <div className='flex bg-gray-200 p-10 rounded-2xl w-[800px] h-[500px] shadow-2xl'>
        <div className='w-[350px] flex '>
          <img src="/image.webp" alt="BMI" className="w-[400px] border-2  rounded-2xl" />
        </div>
        <div className="px-10 ">
          <h1 className="font-medium text-3xl uppercase">BMI Calculator</h1>
           {errorMessage && <p className="text-red-700 text-base my-5">{errorMessage}</p>} 
          <div className="m-2">
            <label htmlFor="height">Height (cm):</label>
            <input type="text" value={height} onChange={(e)=>setHeight(e.target.value)} className='border-2 w-full border-gray-600 p-2 rounded-lg' />
          </div>

          <div className="m-2">
            <label htmlFor="weight">weight (kg):</label>
            <input type="text" value={weight} onChange={(e)=>setWeight(e.target.value)} className='border-2 w-full border-gray-600 p-2 rounded-lg'  />
          </div>

          <button onClick={CalculateBmi} className="m-2 px-4 text-center cursor-pointer  py-1  bg-blue-700 border-2 border-blue-700 text-white hover:bg-blue-900  hover:border-blue-900 rounded-lg">Calculate BMI</button>
          <button onClick={ClearAll} className="m-2 px-8 text-center cursor-pointer   py-1  bg-red-700 border-2 border-red-700 text-white hover:bg-red-900  hover:border-red-900 rounded-lg">Clear All</button>
          {bmi !== null && (
            <div className="m-2 border-2  border-gray-600 p-2 rounded-lg ">
            <p className="font-bold text-blue-700">Your BMI is :{bmi}</p>
            <p>Status: {bmiStatus}</p></div>
          )}
          </div>
        

      </div>

    </section>
  )
}

export default App
