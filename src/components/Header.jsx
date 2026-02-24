import { Link, useNavigate } from "react-router-dom";
import "./style.css"
function Header(){
    const Name=localStorage.getItem("username");
    const navigate=useNavigate();

    const handleLogout=()=>{
         localStorage.clear();
         navigate("/");
    }
   
    return(
        <>
          <header>
                 <h1>Welcome to BPSK Shop</h1>
                 <nav>
                    <Link to="/">Home</Link>
                    <Link to="/products1">Products</Link>
                    <Link to="/cart">Cart</Link>
                    {Name ? <button onClick={handleLogout}>Logout</button> : null}
                     
                </nav>
                 {/* <div id="user-display">Welcome, user</div> */}
                  <div id="user-display">
                    {Name ?`Welcome,${Name}`:""}
                  </div>
                 </header>
        </>
    )
}
export default Header;