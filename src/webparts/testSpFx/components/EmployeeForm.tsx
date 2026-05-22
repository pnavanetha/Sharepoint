import * as React from "react";
import { useState } from "react";

const EmployeeFrom = () => {
    const [employeeName, setEmployeeName] = useState('');
    const [email, setEmail] = useState('');
    const [department, setDepartment] = useState('');
    const [salary, setSalary] = useState('');

    const saveData = async () => {
        const siteUrl = "https://synergycomcom.sharepoint.com/sites/ITTrainings";

        const bodyData = {
            Title: employeeName,
            EmployeeName: employeeName,
            Email: email,
            Department: department,
            Salary: Number(salary)

        };

    //     await fetch(
    //     `${siteUrl}/_api/web/lists/GetByTitle('Employeelist')/items`,
    //     {
    //         method: "POST",

    //         headers: {
    //             "Accept": "application/json;odata=verbose",
    //             "Content-Type": "application/json;odata=verbose"
    //         },

    //         body: JSON.stringify(bodyData)
    //     }
    // );
    //    alert("Employee Saved"); 

    const digestResponse = await fetch(
        `${siteUrl}/_api/contextinfo`,
        {
            method: "POST",
            headers: {
                "Accept": "application/json;odata=verbose"
            }
        }
    );
    const digestData = await digestResponse.json();

    const requestDigest = 
      digestData.d.GetContextWebInformation.FormDigestValue;


    };
    

    return(

        <div>
            <h2>Employee Registration</h2>
            <input
                type="text"
                placeholder="Employee Name"
                value={employeeName}
                onChange={(e) => setEmployeeName(e.target.value)}
               
            />
            <br></br>
            <input 
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
             />
            <br></br>
            <select
                 value={department}
                 onChange={(e) => setDepartment(e.target.value)}
            >
                <option value="">Select Department</option>
                <option value="HR">HR</option>
                <option value="IT">IT</option>
                <option value="Finance">Finance</option>
            </select>
            <br></br>
            <input
                type="number"
                placeholder="Salary"
                value={salary}
                onChange={(e) => setSalary(e.target.value)}
            />
            <br></br>
            <button onClick={saveData}>
                Submit
            </button>


        </div>
    )
}

export default EmployeeFrom;