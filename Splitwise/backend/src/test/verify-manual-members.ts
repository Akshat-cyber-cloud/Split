import axios from 'axios';

async function verify() {
  const email = 'aisha@example.com';
  const password = 'password123';
  const groupId = 1; // Apartment 402
  
  console.log('1. Logging in as Aisha...');
  const loginRes = await axios.post('http://localhost:4000/api/auth/login', { email, password });
  const token = loginRes.data.token;
  console.log('   Token received successfully!');
  
  console.log('2. Adding manual members to group...');
  const payload = {
    members: [
      { name: 'Manual Friend 1', email: 'manual1@example.com' },
      { name: 'Manual Friend 2', email: 'manual2@example.com' }
    ],
    joinedAt: new Date().toISOString()
  };
  
  const manualRes = await axios.post(`http://localhost:4000/api/groups/${groupId}/members/manual`, payload, {
    headers: { Authorization: `Bearer ${token}` }
  });
  console.log('   Members added successfully:', JSON.stringify(manualRes.data, null, 2));

  console.log('3. Fetching group details to verify members...');
  const groupRes = await axios.get(`http://localhost:4000/api/groups/${groupId}`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  console.log('   Active members in group:', groupRes.data.memberships.map((m: any) => m.user.name));
}

verify().catch(console.error);
