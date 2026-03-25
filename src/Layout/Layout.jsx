import React from 'react'
import { Link, Outlet } from 'react-router'

const Layout = () => {
    return (
        <>
            <div>
                <Link to={"/"} ></Link>
                {/* <Link to={"/about"} >Aobut</Link> */}
            </div>
            <div>
                <Outlet />
            </div>
        </>
    )
}

export default Layout
