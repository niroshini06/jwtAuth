import jwt from 'jsonwebtoken';
import User from '../models/userModel.js';

const registerUser = async(email, password) => {
    if(!email || !password) { throw new Error('missing fields')}

    const user = await User.findOne({email});
    if(user)  { throw new Error('user already registered')}

    const newUser = await User.create({ email, password });
    return { message: 'User registered successfully!', userId: newUser._id };
}

const loginUser = async(email, password) => {

    if(!email || !password) { throw new Error('missing fields')}

    const user = await User.findOne({email});
    if(!user)  { throw new Error('user not found')}

    const isMatch = await user.comparePassword(password);
    if (!isMatch) throw new Error('Invalid email or password');

    const token = jwt.sign({id: user._id, email: user.email}, process.env.JWT_SECRET, {expiresIn: '1h'});
    return { token };
}

export default { registerUser, loginUser };