import React from 'react'
import { useSelector } from 'react-redux'
import { Navigate } from 'react-router-dom';


const OpenRoute = ({children}) => {
    const { token } = useSelector((state)=> state.auth);
    if(token === null)
    {
        // so pahle signin ya login pe jana hai warna direct dashboard open kar do
        return children;
    }
    else
    {
        return <Navigate to="/dashboard/my-profile"/>
    }
}

export default OpenRoute