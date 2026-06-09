import User from '../../models/Auth/AuthModel.js'
import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'
import validator from 'validator'

const register = async (req, res) => {
    try {
        const { username, email, password } = req.body

        if (!username || !email || !password) {
            return res.status(400).json({
                success: false,
                error: 'Please fill out all fields'
            })
        }

        if (!validator.isEmail(email)) {
            return res.status(400).json({
                success: false,
                error: 'Invalid Email'
            })
        }

        const isExistUser = await User.findOne({ email })

        if (isExistUser) {
            return res.status(400).json({
                success: false,
                error: 'Email already exists has been taken'
            })
        }

        if (password.length < 6) {
            return res.status(400).json({
                success: false,
                error: 'Password must be at least 6 characters long'
            })
        }

        const hashPassword = await bcrypt.hash(password, 10)

        const user = new User({
            username,
            email,
            password: hashPassword,
        })

        const userData = await user.save()

        if (userData) {
            return res.status(200).json({
                success: true,
                message: "user create successfully",
                data: userData
            })
        }

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal server error",
        })
    }
}

const login = async (req, res) => {
    try {
        const { email, password } = req.body

        const user = await User.findOne({ email })

        if (!user) return res.status(400).json({ error: 'Invalid credentials' });

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ error: 'Invalid credentials' });

        const access_token = jwt.sign({ id: user._id }, process.env.ACCESS_TOKEN_SECRET_KEY, {
            expiresIn: '5m'
        });

       return res.status(200).json({
            success: true,
            access_token,
            id: user._id,
            email: user.email,
            username: user.username,
            message: 'fetch data successfully'
        });
        

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal server error",
        })
    }
}

export {
    register,
    login
}
