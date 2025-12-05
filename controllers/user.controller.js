const User = require("../model/User");

exports.addUser = async (req, res) => {
  try {
    const { name, email, password, phone } = req.body;
    const newUser = new User({ name, email, password, phone });
    await newUser.save();
    res.status(201).json({ message: "User added successfully", user: newUser });
  } catch (error) {
    res
      .status(400)
      .json({ message: "Error adding user", error: error.message });
  }
};

exports.getAllUsers = async (req, res) => {
  try {
    const listUsers = await User.find();
    res.status(200).json({ msg: "List of users", listUsers });
  } catch (error) {
    res.status(500).json({ msg: "failed to get Users", error });
  }
};

exports.getOneUser = async (req, res) => {
  try {
    const { id } = req.params;
    const userToGet = await User.findById(id);
    userToGet
      ? res.status(200).json({ msg: "User found", userToGet })
      : res.status(404).json({ msg: "User not found" });
  } catch (error) {
    res.status(500).json({ msg: "failed to get User", error });
  }
};

//update user
exports.miseAjourUser = async (req, res) => {
  try {
    const { id } = req.params;
    const userToUpdate = await User.findByIdAndUpdate(
      id,
      { $set: { ...req.body } },
      { new: true }
    );

    userToUpdate
      ? res.status(200).json({ msg: "User updated", userToUpdate })
      : res.status(404).json({ msg: "User not found" });
  } catch (error) {
    res.status(500).json({ msg: "failed to update User", error });
  }
};
//delete user
exports.deleteUser = async (req, res) => {
    try {
        const { id } = req.params;
        const userToDelete = await User.findByIdAndDelete(id);
        userToDelete
            ? res.status(200).json({ msg: "User deleted", userToDelete })
            : res.status(404).json({ msg: "User not found" });
    } catch (error) {
        res.status(500).json({ msg: "failed to delete User", error });
    }
};