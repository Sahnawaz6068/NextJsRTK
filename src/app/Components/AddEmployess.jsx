"use client";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { addEmployee } from "../Redux-toolkit/slice";
import Link from "next/link"

const AddEmployess = () => {
  const [empName, setEmpName] = useState("");
  const dispatch = useDispatch();

  //Sending data into the slice
  const dataDispatch = () => {
    console.log(empName);
    dispatch(addEmployee(empName)); //add employee from slice
    setEmpName(""); //addEmployee action isme empName ko insert
  };

  return (
    <div>
      <h2 className="text-2xl">Add Employees</h2>
      <input
        onChange={(e) => setEmpName(e.target.value)}
        value={empName}
        className="border-2 focus:border-blue-500 p-2"
        placeholder="Enter Employee Data"
        type="text"
      ></input>
      <button
        onClick={dataDispatch}
        className="m-2 px-4 py-2 rounded-md  bg-blue-400 text-white"
      >
        Add
      </button>
      <div className="p-4 text-blue-400">
        <Link href="delete-employee">Delete page</Link>
      </div>
    </div>
  );
};

export default AddEmployess;
