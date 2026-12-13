const express = require('express');
const mongoose = require('mongoose');
const path = require('path');

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

require('dotenv').config({ path: path.join(__dirname, '.env') });
const MongoURI = process.env.MONGODB_URI;

if (MongoURI) {
   mongoose.connect(MongoURI)
       .then(() => {
           console.log('Connected to MongoDB');
       })
       .catch((err) => {
           console.error('Error connecting to MongoDB:', err);
       });
} else {
   console.warn('MONGODB_URI is not set in api/.env');
}
const UserSchema = new mongoose.Schema({
    username: String,
    password: String,
});

const User = mongoose.model('User', UserSchema);
app.get('/api/users', async (req, res) => { 
    res.json({ message: "API is working" });
});

app.post('/api/register', async (req,res)=>{
    try{
        const {username,password} = req.body
        if (!username || !password) {
            return res.json({ success: false, message: "Vui lòng nhập đủ tài khoản và mật khẩu!" });
        }
        const existingUser = await User.findOne({ username: username });
        if (existingUser) {
            return res.json({ success: false, message: "Tên tài khoản này đã có người dùng!" });
        }
        await User.create({username: username, password: password});
        res.json({
            success:true,
            message: "đăng kí thành công"
        })
    }catch(error){
        res.json({success:false, message: "đăng kí thất bại"}); 
    }
})
app.post('/api/login', async (req, res) => {
    try {
        const { username, password } = req.body;
        const user = await User.findOne({ username: username});
        if (!user) {
            return res.json({ success: false, message: "Tài khoản không tồn tại!" });
        }
        res.json({ success: true, message: "đăng nhập thành công", username: user.username });
    } catch (error) {
        res.json({ success: false, message: "Đăng nhập thất bại" });
    }
});