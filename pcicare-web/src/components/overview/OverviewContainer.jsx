import React from 'react';
import IP_Overview from './IP_Overview.jsx';
import IU_Overview from './IU_Overview.jsx';

const OverviewContainer = () => {
  // Option 3: Temporary hardcoded for testing (replace this later)
  const userRole = 'ip'; // Change this to 'ip' to test IP overview
  
  // When you're ready to implement real auth, replace above with:
  // const { user } = useAuth();
  // const userRole = user?.role;

  return (
    <>
      {userRole === 'iu' && <IU_Overview />}
      {userRole === 'ip' && <IP_Overview />}
      {!userRole && <div>Please select a role</div>}
    </>
  );
};

export default OverviewContainer;