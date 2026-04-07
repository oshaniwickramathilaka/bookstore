import React from 'react'
import { useContext } from 'react'
import { AuthContext } from '../contacts/AuthProvider'
import {Navigate, useLocation } from 'react-router-dom'

const PrivateRoute = ({children}) => {
    const{user,loading}=useContext(AuthContext)
    const location=useLocation()
    if (loading) {
    return (<div style={{ textAlign: 'center', padding: '2rem' }}>
      <div style={{
        border: '6px solid #f3f3f3',
        borderTop: '6px solid #333',
        borderRadius: '50%',
        width: '40px',
        height: '40px',
        animation: 'spin 1s linear infinite',
        margin: 'auto'
      }}></div>

      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
    )
   
       
     // or show your <Spinner />
  }
   
    if(user){
        return children
    }
  return <Navigate to="/login" state={{from:location}}replace ></Navigate>
  
}

export default PrivateRoute
