const express = require("express");
const app = express();
const connectDB = require("./config/database");
const User = require("./models/user");
const Validation=require("./utils/Validation.jsx")
const bcrypt=require("bcrypt")
app.use(express.json());


app.post("/login",async (req,res)=>{
  try{
      const { emailId,password}=req.body;
      const data=await User.findOne({emailId:emailId})

      if(!data)
      {
        throw new Error("user doent exist");
      }
      const ispass=await bcrypt.compare(password,data.password)
      if(!ispass)
      {
        throw new Error("pass is wrong");
      }
      else
      {
        res.send("login                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              successful")
      }
  }
  catch (err) {
    res.status(400).send("Error: " + err.message);
  }});

// ✅ fixed route name + response
app.get("/users", async (req, res) => {
  try {
    const users = await User.find({});
    res.status(200).json(users); // ✅ send data instead of log
  } catch (err) {
    res.status(400).send("Error: " + err.message);
  }
});

app.delete("/user/:id", async (req, res) => {
  try {
    const userId = req.params.id;

    const deletedUser = await User.findByIdAndDelete(userId);

    if (!deletedUser) {
      return res.status(404).send("User not found ❌");
    }

    res.status(200).send("User deleted successfully ✅");
  } catch (err) {
    res.status(400).send("Error: " + err.message);
  }
});

app.patch("/user", async (req, res) => {
  try {
    const { emailId, ...updates } = req.body;

    const allowedUpdates = ["firstName", "lastName", "age", "gender"];
    const isValidOperation = Object.keys(updates).every((key) =>
      allowedUpdates.includes(key)
    );

    if (!isValidOperation) {
      return res.status(400).send("Invalid updates ❌");
    }

    const updatedUser = await User.findOneAndUpdate(
      { emailId },
      updates,
      { new: true, runValidators: true }
    );

    if (!updatedUser) {
      return res.status(404).send("User not found ❌");
    }

    res.json(updatedUser);
  } catch (err) {
    res.status(400).send(err.message);
  }
});

app.post("/signup", async (req, res) => {
  try {
     Validation(req);
    const {password,firstName,lastName,age,emailId}=req.body;
    const passhash=await bcrypt.hash(password,10);
    const user = new User({
      firstName,
      lastName,
      age,
      password:passhash,
      emailId

    });
    await user.save();

    res.status(200).send("User created successfully ✅");
  } catch (err) {
    res.status(400).send("Error: " + err.message);
  }
});

connectDB()
  .then(() => {
    console.log("database connected");
    app.listen(3000, () => {
      console.log("server running on port 3000");
    });
  })
  .catch((err) => {
    console.log(err);
  });