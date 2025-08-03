import React from 'react';
import Profilepage from '@/components/Profilepage';

const Profile = async ({ params }) => {
  const { username } = await params; // Extract the dynamic route parameter
  return <Profilepage username={username} />;
};

export default Profile;
