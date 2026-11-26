
const jwt = require('jsonwebtoken')
const User = require('../models/User')

const startDemo = async (req, res) => {
  try {
    if (process.env.DEMO_MODE !== 'true') {
      return res.status(404).json({
        success: false,
        message: 'Demo access is unavailable',
      })
    }

    const user = await User.findOne({
      email: 'demo@labcare.com',
      role: 'staff',
      isActive: true,
    })

    if (!user) {
      return res.status(503).json({
        success: false,
        message: 'Demo account is not configured',
      })
    }

    const token = jwt.sign(
      {
        id: user._id,
        role: 'demo',
      },
      process.env.JWT_SECRET,
      {
        expiresIn: '2h',
      }
    )

    return res.status(200).json({
      success: true,
      message: 'Demo access started',
      token,
      user: {
        id: user._id,
        name: 'Demo Viewer',
        email: 'demo@labcare.com',
        role: 'demo',
      },
    })
  } catch (error) {
    console.error('DEMO ERROR:', error)

    return res.status(500).json({
      success: false,
      message: 'Unable to start demo',
    })
  }
}

module.exports = {
  startDemo,
}
