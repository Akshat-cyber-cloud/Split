import axios from 'axios';

async function verify() {
  const email = 'aisha@example.com';
  const password = 'password123';
  
  console.log('1. Logging in as Aisha...');
  const loginRes = await axios.post('http://localhost:4000/api/auth/login', { email, password });
  const token = loginRes.data.token;
  console.log('   Token received successfully!');
  
  console.log('2. Fetching dashboard summary...');
  const dashboardRes = await axios.get('http://localhost:4000/api/balances/dashboard', {
    headers: { Authorization: `Bearer ${token}` }
  });
  console.log('   Dashboard Data:', JSON.stringify(dashboardRes.data, null, 2));
  
  console.log('3. Creating a new group...');
  const createGroupRes = await axios.post('http://localhost:4000/api/groups', 
    { name: 'Testing Group' },
    { headers: { Authorization: `Bearer ${token}` } }
  );
  console.log('   Group created successfully:', createGroupRes.data);
  
  console.log('4. Fetching dashboard summary again...');
  const dashboardRes2 = await axios.get('http://localhost:4000/api/balances/dashboard', {
    headers: { Authorization: `Bearer ${token}` }
  });
  console.log('   Updated Dashboard Groups:', dashboardRes2.data.groups);
}

verify().catch(console.error);
