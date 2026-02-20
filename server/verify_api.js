const http = require('http');

const makeRequest = (options, data) => {
  return new Promise((resolve, reject) => {
    const req = http.request(options, (res) => {
      let body = '';
      res.on('data', (chunk) => body += chunk);
      res.on('end', () => {
        try {
            resolve({ statusCode: res.statusCode, body: JSON.parse(body) });
        } catch (e) {
            resolve({ statusCode: res.statusCode, body: body });
        }
      });
    });

    req.on('error', (e) => reject(e));

    if (data) {
      req.write(JSON.stringify(data));
    }
    req.end();
  });
};

const runTests = async () => {
  try {
    console.log('--- Testing API ---');

    // 1. Test Login (Success)
    console.log('Testing Login (Success)...');
    const loginRes = await makeRequest({
      hostname: 'localhost',
      port: 5000,
      path: '/api/auth/login',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    }, { email: 'jfherrero@gmail.com', password: '1234' });

    if (loginRes.statusCode === 200 && loginRes.body.accessToken) {
        console.log('✅ Login Successful');
    } else {
        console.error('❌ Login Failed', loginRes);
    }

    // 2. Test Login (Failure)
    console.log('Testing Login (Failure)...');
    const loginFailRes = await makeRequest({
      hostname: 'localhost',
      port: 5000,
      path: '/api/auth/login',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    }, { email: 'jfherrero@gmail.com', password: 'wrong' });

    if (loginFailRes.statusCode === 401) {
        console.log('✅ Login Failure handled correctly');
    } else {
        console.error('❌ Login Failure test failed', loginFailRes);
    }

    // 3. Get Trips
    console.log('Testing Get Trips...');
    const tripsRes = await makeRequest({
      hostname: 'localhost',
      port: 5000,
      path: '/api/trips',
      method: 'GET'
    });

    if (tripsRes.statusCode === 200 && Array.isArray(tripsRes.body)) {
        console.log(`✅ Trips retrieved: ${tripsRes.body.length}`);
    } else {
        console.error('❌ Get Trips failed', tripsRes);
    }

  } catch (err) {
    console.error('Test execution failed:', err);
  }
};

// Wait for server to start, then run
setTimeout(runTests, 2000);
