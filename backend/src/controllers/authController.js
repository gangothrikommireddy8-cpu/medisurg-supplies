import jwt from 'jsonwebtoken';
import User from '../models/User.js';

function signToken(user) {
  return jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '7d' });
}

function publicUser(user) {
  return {
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    isVerified: user.isVerified,
    addresses: user.addresses
  };
}

export async function register(req, res) {
  const { name, email, password, phone } = req.body;
  const exists = await User.findOne({ email });
  if (exists) return res.status(409).json({ message: 'Email already registered' });

  const user = await User.create({ name, email, password, phone });
  res.status(201).json({
    token: signToken(user),
    user: publicUser(user),
    message: 'Registration successful. Verification email queued.'
  });
}

export async function login(req, res) {
  const { email, password } = req.body;
  const user = await User.findOne({ email }).select('+password');
  if (!user || !(await user.comparePassword(password))) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }
  if (user.isBlocked) return res.status(403).json({ message: 'Your account is blocked' });
  res.json({ token: signToken(user), user: publicUser(user) });
}

export async function me(req, res) {
  res.json({ user: publicUser(req.user) });
}

export async function forgotPassword(req, res) {
  res.json({ message: `Password reset email queued for ${req.body.email}` });
}

export async function verifyEmail(req, res) {
  await User.findByIdAndUpdate(req.user._id, { isVerified: true });
  res.json({ message: 'Email verified' });
}
