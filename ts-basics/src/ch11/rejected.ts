// #region reject
function login(password: string): Promise<string> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (password === 'Customer@123') resolve('token-abc');
      else reject(new Error('Invalid email or password'));
    }, 100);
  });
}

try {
  console.log('Token:', await login('Customer@123'));
  console.log('Token:', await login('wrong'));
} catch (error) {
  console.log('Login failed:', (error as Error).message);
}
// #endregion
