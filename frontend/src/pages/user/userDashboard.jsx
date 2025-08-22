import { Outlet } from "react-router-dom"
import NavBar from "../../components/userNav"

function UserDashboard()
{

  return (
    <>
        <NavBar />
        <h1>User Dashboard</h1>
        <Outlet />
    </>
  )

}

export default UserDashboard