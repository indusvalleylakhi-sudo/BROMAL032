import React from 'react';
const LoginPage = ({ onLogin }) => <div>Login Page Placeholder<button onClick={()=>onLogin({username:'test'})}>Login</button></div>;
export default LoginPage;
