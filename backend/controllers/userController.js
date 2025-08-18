const { User ,Gym } = require("../models");
const generateToken = require("../utils/generateToken");

exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.findAll({ attributes: { exclude: ['password'] } });
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getUserById = async (req, res) => {
  try {
    const u = await User.findByPk(req.params.id, { attributes: { exclude: ['password'] } });
    if (!u) return res.status(404).json({ message: 'Not found' });
    res.json(u);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateUser = async (req, res) => {
  try {
    const u = await User.findByPk(req.params.id);
    if (!u) return res.status(404).json({ message: 'Not found' });

    // only allow some fields
    const allowed = ['fullName','phone','avatarUrl','isActive'];
    for (let k of allowed) if (req.body[k] !== undefined) u[k] = req.body[k];

    await u.save();
    res.json({ message: 'Updated', user: { id: u.id, fullName: u.fullName, email: u.email, role: u.role } });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// superadmin can create gym owners easily
exports.createGymOwner = async (req, res) => {
  try {
    const { fullName, email, password, phone } = req.body;

    if (!fullName || !email || !password) {
      return res.status(400).json({ message: "Missing fields" });
    }

    // Check if email is already taken
    const exists = await User.findOne({ where: { email } });
    if (exists) {
      return res.status(400).json({ message: "Email already used" });
    }


    // Create gym owner
    const user = await User.create({
      fullName,
      email,
      password ,
      role: "gym_owner",
      phone,
    });

    // Generate token (auto login)
    const token = generateToken(user);

    res.status(201).json({
      message: "Gym owner created and signed in successfully",
      user: {
        id: user.id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
      },
      token,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


exports.createTrainers = async (req, res) => {
  try {
    const { fullName, email, password, phone, gymId } = req.body;

    if (!fullName || !email || !password  || !gymId ) {
      return res.status(400).json({ message: "Missing fields" });
    }

 // If gym_owner, verify they own the gym
    if (req.user.role === "gym_owner") {
      const gym = await Gym.findByPk(gymId);
      if (!gym || gym.ownerId !== req.user.id) {
        return res.status(403).json({ message: "You can only create trainers for your own gym" });
      }
    }


    // Check if email is already taken
    const exists = await User.findOne({ where: { email } });
    if (exists) {
      return res.status(400).json({ message: "Email already used" });
    }


    // Create gym owner
    const user = await User.create({
      fullName,
      email,
      password ,
      role: "trainer",
      phone,
      gymId,
    });

    // Generate token (auto login)
    const token = generateToken(user);

    res.status(201).json({
      message: "trainer created and signed in successfully",
      user: {
        id: user.id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
      },
      token,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


exports.getTrainers = async (req, res) => {
  try {
    console.log("loading trainers");
    let trainers;

    if (req.user.role === "superadmin") {
      trainers = await User.findAll({ where: { role: "trainer" } });
      console.log(trainers);
    } 
    else if (req.user.role === "gym_owner") {
      // Get gyms owned by the current gym owner
      const gyms = await Gym.findAll({ where: { ownerId: req.user.id } });
      const gymIds = gyms.map(g => g.id);

      trainers = await User.findAll({
        where: { role: "trainer", gymId: gymIds }
      });
      console.log(trainers);
    } 
    else {
      return res.status(403).json({ message: "Not authorized" });
    }

    res.json(trainers);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};