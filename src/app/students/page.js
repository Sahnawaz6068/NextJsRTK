'use client'

import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { addStudents } from '../Redux-toolkit/mySlice';

const Student = () => {
    const [std, setStd] = useState("");
    const dispatch = useDispatch();
    //Fetching data from store
    const stdData = useSelector((data) => data.studentData.students);

    return (
        <div className="flex flex-col items-center gap-4 p-6 bg-gray-50 min-h-screen">
            <h2 className="text-xl font-semibold">Register Student</h2>
            
            <input 
                onChange={(e) => setStd(e.target.value)} 
                className="border border-gray-300 rounded-md p-2 w-64 focus:outline-none focus:ring-2 focus:ring-blue-400" 
                type="text" 
                placeholder="Enter student name"
            />

            <button 
                onClick={() => dispatch(addStudents(std))} 
                className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition"
            >
                Register
            </button>

            <h4 className="text-lg font-medium mt-4">Show Students</h4>
            <div className="space-y-1">
                {stdData.length  && stdData.map((item) => (
                    <h6 key={item.id} className="text-gray-700">{item.name}</h6>
                ))}
            </div>
        </div>
    )
}

export default Student
