import axios from "axios"
import { useState } from "react"

function AddUser()
{ 
    const [ formData , setFormData ]  = useState({})
    const [msg , setMsg ] =  useState(null)

  function inpHandler(e)
  {    
    setFormData({ ...formData  ,[e.target.name] : e.target.value  })      
  }
  async function formHandler(event)
  {
      event.preventDefault()
      const res = await axios.post("http://localhost:8000/admin/addUser",formData)      
      console.log(res); 
      setMsg(res.data.msg)    
      
  }
  return (
    <>
        
        <div align='center'>
          <form method="post" onSubmit={formHandler} >
            <table className="table table-bordered w-50 text-center">
              <thead className="table-dark">
                <tr>
                  <td colSpan={2} >Add New User</td>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td> User Name </td> <td> <input type="text" name="unm" onInput={inpHandler} /> </td>
                </tr>
                <tr>
                  <td> Password </td> <td> <input type="password" name="pwd" onInput={inpHandler}  /> </td>
                </tr>              

                  <tr>
                  <td> Email </td> <td> <input type="email" name="mailId" onInput={inpHandler}  /> </td>
                </tr>
                <tr>
                  <td colspan="2" > <input type="submit" name="subBtn" /> </td>
                </tr>
              </tbody>

            </table>
          </form>

          { msg && ( 
            <p className="alert alert-success w-50 mx-auto ">
                { msg }
            </p>
          )}

        
        </div>
    </>
  )
}

export default AddUser