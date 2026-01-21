import { Router, Request, Response } from 'express';
import crypto from 'crypto';
import axios from 'axios';

const router = Router();

// POST /api/login - Dummy login that creates a Sonex session
router.post('/login', async (req: Request, res: Response) => {
  console.log("Enetered")
  const { email, password } = req.body as { email?: string; password?: string };


  if (!email || !password) {
    res.status(400).json({ error: 'email and password are required' });
    return;
  }

  // Dummy auth_token from email+password (no DB)
  const auth_token = `${email}:${password}`;

  try {

    const token = auth_token;

    const refreshToken = `refresh_${Date.now()}_${crypto.randomBytes(8).toString('hex')}`;

    const userId = `user_${crypto.createHash('sha256').update(email).digest('hex').slice(0, 12)}`;

    res.json({
        // session, for splitwise
        // auth_token, for splitwise
        // token: auth_token, for splitwise
      success: true,
      message: 'Login successful',
      data: {
        user: {
          id: userId,
          email: email,
          name: 'John Doe',
          createdAt: new Date().toISOString()
        },
        token: token,
        refreshToken: refreshToken
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to create session'
    });
  }
});

// POST /api/session - Create Sonex session
// router.post('/session', async (req: Request, res: Response) => {
//   const auth_token = req.body.auth_token || "bharath@123";
//   const api_key = process.env.API_KEY || '';

//   // Debug logging
//   console.log('Attempting to create session with:');
//   console.log('- auth_token:', auth_token ? `${auth_token.substring(0, 20)}...` : 'MISSING');
//   console.log('- api_key:', api_key ? `${api_key.substring(0, 20)}...` : 'MISSING');

//   if (!api_key) {
//     return res.status(400).json({
//       success: false,
//       message: 'API_KEY environment variable is not set'
//     });
//   }

//   try {
//     const session = await axios.post('http://localhost:5000/api/session', 
//       { api_key },
//       {
//         headers: {
//           'Authorization': `Bearer ${auth_token}`,
//           'Content-Type': 'application/json'
//         }
//       }
//     );
//     res.json({
//       session,
//       auth_token,
//       token: auth_token
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       error: 'Failed to create session'
//     });
//   }
// });

router.post('/session', async (req: Request, res: Response) => {
  const auth_token = req.body.auth_token || "bharath@123";
  const api_key = process.env.API_KEY || '';

  // Debug logging
  console.log('Attempting to create session with:');
  console.log('- auth_token:', auth_token ? `${auth_token.substring(0, 20)}...` : 'MISSING');
  console.log('- api_key:', api_key ? `${api_key.substring(0, 20)}...` : 'MISSING');

  if (!api_key) {
    return res.status(400).json({
      success: false,
      message: 'API_KEY environment variable is not set'
    });
  }

  try {
    const session = await axios.post('http://localhost:5000/api/sonex-session', 
      { api_key },
      {
        headers: {
          'Authorization': `Bearer ${auth_token}`,
          'Content-Type': 'application/json'
        }
      }
    );
    
    return res.json(session.data);
  } catch (error: any) {
    // Better error handling
    const errorMessage = error.response?.data?.message || error.message;
    const errorCode = error.response?.data?.code || 'SESSION_ERROR';
    
    console.error('Session creation failed:', {
      status: error.response?.status,
      message: errorMessage,
      code: errorCode,
      data: error.response?.data
    });
    
    return res.status(error.response?.status || 500).json({
      success: false,
      message: errorMessage,
      code: errorCode
    });
  }
});
export default router;

