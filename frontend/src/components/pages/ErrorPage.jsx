import React from 'react';
const ErrorPage = ({ code = '404', title = 'Not Found', message = 'Page not found.' }) => (
  <div>
    <h1>{code} - {title}</h1>
    <p>{message}</p>
  </div>
);
export default ErrorPage;
