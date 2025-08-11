'use client'
import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { APIData } from '../Redux-toolkit/slice'

const ApiData = () => {
    const dispatch = useDispatch();

    const employeeApiData = useSelector((state) => state.employeeData.employeesAPIData);
    const isLoading = useSelector((state) => state.employeeData.isLoading);
    const error = useSelector((state) => state.employeeData.error);

    useEffect(() => {
        dispatch(APIData ()); 
    }, [dispatch]);

    return (
        <div className="flex justify-center items-center min-h-screen bg-gray-50">
            <div className="p-6 bg-white rounded-lg shadow-md w-full max-w-md">
                <h1 className="text-2xl font-semibold mb-4">Employee Data</h1>

                {isLoading && <p className="text-blue-500">Loading...</p>}
                {error && <p className="text-red-500">Error: {error}</p>}

                {employeeApiData.length > 0 && (
                    <div className="space-y-2">
                        {employeeApiData.map((item) => (
                            <h3 key={item.id} className="text-gray-700">{item.name}</h3>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default ApiData;
