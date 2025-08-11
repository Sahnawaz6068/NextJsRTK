const { configureStore } = require("@reduxjs/toolkit");
import employeesReducer from "./slice";
import myStudent from "./mySlice";

export const store = configureStore({
  reducer: {
    employeeData: employeesReducer,
    studentData: myStudent,
  },
});
