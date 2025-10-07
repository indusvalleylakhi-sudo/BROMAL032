import React from 'react';

const Layout = ({ children, user, onLogout }) => (
  <div>
    <header style={{background:'#eee',padding:'1rem'}}>Header - User: {user?.username || 'Guest'} <button onClick={onLogout}>Logout</button></header>
    <main>{children}</main>
    <footer style={{background:'#eee',padding:'1rem'}}>Footer</footer>
  </div>
);

export default Layout;
