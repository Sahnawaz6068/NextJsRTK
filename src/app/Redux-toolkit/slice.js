import { act } from "react";

const { createSlice ,nanoid, createAsyncThunk } = require("@reduxjs/toolkit");

//Initial state 
const initialState={
    employees:[],
    isLoading:false,
    error:null,
    employeesAPIData:[]
}

export const APIData=createAsyncThunk("API-DATA",async()=>{
    const response=await fetch("https://jsonplaceholder.typicode.com/users");
    return response.json();
})

//Creating a slice
const Slice=createSlice({
    name:'addEmployeeSlice', // name
    initialState,            // InitialState
    reducers:{               // Reducers
        addEmployee:(state,action)=>{  //Action
            console.log(action)
            const data={
                id:nanoid(),
                name:action.payload
            }
            state.employees.push(data);
        },

        removeEmployee:(state,action)=>{
        console.log(action.payload)
        const data=state.employees.filter((item)=>{
            return item.id!== action.payload
        })
        state.employees=data;
    }
    },
    extraReducers:(builder)=>{
        builder.addCase(APIData.pending,(state)=>{
            state.isLoading=true;
            state.error=null;
        })

         builder.addCase(APIData.fulfilled,(state,action)=>{
            state.isLoading=false;
            state.employeesAPIData=action.payload;
        })

         builder.addCase(APIData.rejected,(state,action)=>{
            state.isLoading=false;
            state.error=action.error.message;
        })
    }
})

export const {addEmployee,removeEmployee}=Slice.actions;
export default Slice.reducer;