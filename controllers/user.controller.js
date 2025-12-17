const User = require("../models/user.model")
const asyncWrapper = require("../middleware/asyncWrapper")
const httpStatusText = require("../utils/httpStatusText")
const appError = require("../utils/appError")
const bcrypt = require("bcryptjs")
const generateJWT = require("../utils/generateJWT")
const userRoles = require("../utils/userRoles")
const userAnswers = require("../models/userAnswers.model")
const quizResults = require("../models/quizResult.model")
const fs = require('fs');
const path = require('path');

const register = asyncWrapper(async (req, res, next) => {
    const { firstName, lastName, email, phone, password, role, parentId } = req.body

    const oldUser = await User.findOne({ $or: [{ email: email }, { phone: phone }] });
    if (oldUser) {
        const error = appError.create("User already exists", 400, httpStatusText.FAIL)
        return res.status(error.statusCode).json({ error })
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User(
        {
            firstName,
            lastName,
            email,
            phone,
            password: hashedPassword,
            role
        }
    )
    if (parentId && parentId != "" && role == userRoles.STUDENT) {
        const parent = await User.findOne({ _id: parentId, role: userRoles.PARENT });
        parent.childernEmails.push({ email, studentId: newUser._id });
        await parent.save();
    }
    const token = await generateJWT({ email: newUser.email, id: newUser._id, role: newUser.role })
    newUser.token = token;

    await newUser.save()
    res.status(200).json({ status: httpStatusText.SUCCESS, data: { user: newUser } })


});

const login = asyncWrapper(async (req, res, next) => {
    const { email, password } = req.body;
    if (!email || !password) {
        const error = appError.create("email and password are required", 400, httpStatusText.FAIL)
        next(error);
    }
    const user = await User.findOne({ email: email });
    if (!user) {
        const error = appError.create("user not found", 400, httpStatusText.FAIL)
        return next(error)
    }
    const matchedPassword = await bcrypt.compare(password, user.password)
    if (user && matchedPassword) {
        const token = await generateJWT({ email: user.email, id: user._id, role: user.role })
        res.status(200).json({ status: httpStatusText.SUCCESS, data: { token } })
        //blacklist.removeTokenFromBlacklist(token)

    }
    else {
        const error = appError.create("something wroung", 500, httpStatusText.ERROR)
        return next(error)
    }
});


const viewAccount = asyncWrapper(async (req, res, next) => {
    const userId = req.currentUser.id
    // const {userId} = req.params.id
    const user = await User.findById(
        { _id: userId },
        { token: 0, password: 0 }
    )
    if (!user) {
        const error = appError.create("No user found", 400, httpStatusText.FAIL)
        return res.status(error.statusCode).json({ error })
    }
    else {
        res.status(200).json({ status: httpStatusText.SUCCESS, data: user })
    }

});

const getAllUser = asyncWrapper(async (req, res, next) => {
    const { role } = req.query;
    if (role === "teacher") {
        const users = await User.find({ role: userRoles[role.toUpperCase()] });
        res.status(200).json({ users })

    } else if (role === "student") {
        const users = await User.find({ role: userRoles[role.toUpperCase()] });
        res.status(200).json({ users })

    } else if (role === "parent") {
        const users = await User.find({ role: userRoles[role.toUpperCase()] });
        res.status(200).json({ users })
    } else {
        const users = await User.find();
        res.status(200).json({ users })

    }
});

const getUserById = asyncWrapper(async (req, res, next) => {
    const user = await User.findById(req.params.id)
    if (!user) {
        const error = appError.create("No user found", 400, httpStatusText.FAIL)
        return res.status(error.statusCode).json({ error })
    }
    res.json({ status: httpStatusText.SUCCESS, data: user })
});

const getChildrenOfSpecificParent = asyncWrapper(async (req, res, next) => {
    const parent = await User.findById(req.params.id);
    if (!parent || parent.role !== userRoles.PARENT) {
        const error = appError.create("No parent found with the given ID", 400, httpStatusText.FAIL);
        return res.status(error.statusCode).json({ error });
    }

    return res.status(200).json({
        status: httpStatusText.SUCCESS,
        data: parent.childernEmails
    });
});

const deleteUser = asyncWrapper(async (req, res, next) => {
    const { id } = req.params.id
    const user = await User.findById(req.params.id)
    if (!user) {
        const error = appError.create("No user found", 400, httpStatusText.FAIL)
        return res.status(error.statusCode).json({ error })
    } else {
        await User.deleteOne({ _id: req.params.id })
        await userAnswers.deleteOne({ userId: req.params.id })
        await quizResults.deleteOne({ userId: req.params.id })
        res.json({ status: httpStatusText.SUCCESS, data: null })

    }
});

const updateUser = asyncWrapper(async (req, res, next) => {
    const { id } = req.params;
    const updates = req.body;
    const user = await User.findById(id);

    if (!user) {
        const error = appError.create("No user found", 400, httpStatusText.FAIL)
        return res.status(error.statusCode).json({ error });
    }

    Object.keys(updates).forEach((key) => {
        user[key] = updates[key];
    });

    await user.save();

    return res.status(200).json({ status: httpStatusText.SUCCESS, data: { user } });
});


const addChildEmail = asyncWrapper(async (req, res, next) => {
    const { childrenEmails } = req.body;  // Correct spelling
    const parentId = req.params.id;

    // Find the parent by ID and role 'PARENT'
    const parent = await User.findOne({ _id: parentId, role: "PARENT" });
    if (!parent) {
        const error = appError.create("No parent found with the given ID", 400, httpStatusText.FAIL);
        return res.status(error.statusCode).json({ error });
    }

    // If childrenEmails is provided, validate and update the parent's childrenEmails field
    if (childrenEmails) {
        // Validate if the childrenEmails is a string or an array of emails
        const emailArray = Array.isArray(childrenEmails) ? childrenEmails : [childrenEmails]; // Convert to an array if it's a single string

        // Find if the provided emails already exist in the system
        const existingChildren = await User.find({ email: { $in: emailArray } });

        // If some provided emails are invalid, return an error
        if (existingChildren.length !== emailArray.length) {
            const error = appError.create("child emails do not exist", 400, httpStatusText.FAIL);
            return res.status(error.statusCode).json({ error });
        }

        // Add the new child emails to the parent's current childrenEmails (if any)
        parent.childernEmails = parent.childernEmails
            ? [...parent.childernEmails, ...emailArray]  // Add new emails to the existing ones (if any)
            : emailArray;  // Otherwise, just set the new emails as an array
    }

    // Save the updated parent
    await parent.save();

    // Return the updated list of childrenEmails
    res.json({
        status: httpStatusText.SUCCESS,
        message: "Child emails added successfully",
        data: { childrenEmails: parent.childernEmails }  // Correct spelling here
    });
});




const uploadImage = asyncWrapper(async (req, res, next) => {
    const userId = req.currentUser.id;

    if (!req.file) {
        const error = appError.create("Image is required", 400, httpStatusText.FAIL);
        return next(error);
    }

    const user = await User.findById(userId);
    if (!user) {
        const error = appError.create("User not found", 404, httpStatusText.FAIL);
        return next(error);
    }

    const imageFile = req.file.filename;
    user.profileImage = imageFile;
    await user.save();

    res.status(200).json({
        status: httpStatusText.SUCCESS,
        data: {
            user,
            profileImageUrl: `/uploads/${imageFile}` // تم تصحيح السطر هنا
        }
    });
});




const searchAccount = asyncWrapper(async (req, res, next) => {
    const { keyword, role } = req.query;

    if (!keyword || !role) {
        const error = appError.create("Keyword and role are required", 400, httpStatusText.FAIL);
        return res.status(error.statusCode).json({ error });
    }

    const searchCriteria = {
        role: userRoles[role.toUpperCase()],
        $or: [
            { email: { $regex: keyword, $options: 'i' } },
            { phone: { $regex: keyword, $options: 'i' } },
            { firstName: { $regex: keyword, $options: 'i' } },
            { lastName: { $regex: keyword, $options: 'i' } },
            {
                $expr: {
                    $regexMatch: {
                        input: { $concat: ["$firstName", " ", "$lastName"] },
                        regex: keyword,
                        options: "i"
                    }
                }
            }
        ]
    };

    const users = await User.find(searchCriteria);

    if (!users || users.length === 0) {
        const error = appError.create("No user found", 400, httpStatusText.FAIL);
        return res.status(error.statusCode).json({ error });
    }

    res.json({ status: httpStatusText.SUCCESS, data: { user: users } });
});




const logout = async (req, res, next) => {
    // Since we're not checking the token, we just acknowledge the request
    res.status(200).json({ status: httpStatusText.SUCCESS, data: 'Logged out successfully' });
};

module.exports = {
    register,
    login,
    viewAccount,
    getAllUser,
    deleteUser,
    updateUser,
    addChildEmail,
    uploadImage,
    getUserById,
    searchAccount,
    logout,
    getChildrenOfSpecificParent
}