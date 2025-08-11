'use client'

import Link from "next/link"
import { useDispatch, useSelector } from "react-redux"
import { removeEmployee } from "../Redux-toolkit/slice";

const DeleteEmployee = () => {
    const data=useSelector((value)=>value.employeeData.employees);
    const dispatch=useDispatch();
  return (
    <div className="flex justify-center items-center  ">
       <div>Delete page</div> 
       {
        data.map((item)=>(
            <div key={item.id}>
            <span >{item.name}</span>
            <button onClick={()=>dispatch(removeEmployee(item.id))} className="bg-red-600 px-4 py-2 rounded-md text-white">Delete me</button>
            </div>
        ))
       }
    </div>
  )
}

export default DeleteEmployee