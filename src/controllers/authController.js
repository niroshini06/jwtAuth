import authService from '../services/authService.js';

const registerUser = async (req, res) => {
  try {
    const result = await authService.registerUser(
      req.body.email,
      req.body.password,
    );
    res.status(201).json(result);
  } catch (error) {
    const status =
      error.message === "User already exists" ||
      error.message === "Missing fields"
        ? 400
        : 500;
    res.status(status).json({ error: error.message });
  }
};

const login = async (req, res) => {
  try {
    const result = await authService.loginUser(req.body.email, req.body.password);
    res.json(result);
  } catch (error) {
    const status = error.message === 'Invalid email or password' || error.message === 'Missing fields' ? 400 : 500;
    res.status(status).json({ error: error.message });
  }
};

export default { registerUser, login };
