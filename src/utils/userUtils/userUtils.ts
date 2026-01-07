
export const getUserdetails:any = () => {
  const token = (localStorage.getItem('token') || '');

  const ROLE = (localStorage.getItem('role') || '');
  const USERID = (localStorage.getItem('userId') || '');
  const isAuthentication = (localStorage.getItem('role') || '');
  const instituteID = (localStorage.getItem('instituteId') || '');
  const roleID = (localStorage.getItem('roleId') || '');
  //  const token = (localStorage.getItem('token') || '');
  const userName = (localStorage.getItem('userName') || '');

  return {
    role: ROLE,
    isAuthenticated: isAuthentication,
    institute: { id: instituteID },
    soId: { id: USERID },
    roleId: { id: roleID },
    araspocId: { id: USERID },
    token: token,
    userId: USERID,
    userName: userName,
  };
};
