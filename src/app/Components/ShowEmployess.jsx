'use client'
import { useDispatch, useSelector } from "react-redux"
import { removeEmployee } from "../Redux-toolkit/slice";


const ShowEmployess = () => {
    const dispatch=useDispatch();
    const employeeData=useSelector((data)=>data.employeeData.employees);
            //Data.initialstate);
  return (
    <div>
        <h2 className="px-4 py-2 bg-blue-500 text-center  text-amber-50 rounded-2xl">Show Employees</h2>
        {
            employeeData.map((item)=>(
                <h4 key={item.id}><span className="text-2xl"> {item.name} </span> 
                <button onClick={()=>dispatch(removeEmployee(item.id))} className="mx-4 mt-4 text-white rounded-md bg-red-500 px-4 py-2">Remove employee</button> </h4>
            ))                           //removeEmployee action
        }
    </div> 
  )
}

export default ShowEmployess