import React from 'react';
import IP_Applications from './IP_Applications.jsx';
import IU_Applications from './IU_Applications.jsx';

const ApplicationsContainer = () => {
  // Option 3: Temporary hardcoded for testing (replace this later)
  const userRole = 'ip'; // Change this to 'ip' to test IP overview
  
  // When you're ready to implement real auth, replace above with:
  // const { user } = useAuth();
  // const userRole = user?.role;

  return (
    <>
      {userRole === 'iu' && <IU_Applications />}
      {userRole === 'ip' && <IP_Applications />}
      {!userRole && <div>Please select a role</div>}
    </>
  );
};

export default ApplicationsContainer;