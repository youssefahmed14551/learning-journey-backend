const express = require("express")
const router = express.Router();
const userController = require("../controllers/user.controller")
const allowedTo = require("../middleware/allowedTo")
const userRoles = require("../utils/userRoles")
const verifyToken = require("../middleware/verifyToken")
const multer = require("multer");
const path = require('path');
const appError = require('../utils/appError'); // Assuming appError is set up to handle errors

// Configure diskStorage to specify where files are stored and how they are named
const diskStorage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads'); // Store files in the 'uploads' directory
    },
    filename: function (req, file, cb) {
        const fileExtension = path.extname(file.originalname); // Get file extension (e.g., .jpg, .png)
        const fileName = Date.now() + '-' + Math.round(Math.random() * 1E9) + fileExtension; // Create a unique file name
        cb(null, fileName); // Set the file name
    }
});

// File filter to allow only images (JPEG/PNG)
const fileFilter = (req, file, cb) => {
    const imageMimeTypes = ['image/jpeg', 'image/jpg', 'image/png'];
    if (imageMimeTypes.includes(file.mimetype)) {
        cb(null, true); // Accept the file
    } else {
        cb(appError.create('File must be an image (JPEG/PNG)', 400, 'FAIL'), false); // Reject the file with an error
    }
};

// Set up multer with storage and file filter
const upload = multer({ storage: diskStorage, fileFilter });


 
router.route("/searchAccount")   // test done
    .get(verifyToken,allowedTo(userRoles.ADMIN),userController.searchAccount)
    
router.route("/register")   // test done
    .post(userController.register);



router.route("/login")   // test done
    .post(userController.login)
    
router.route("/Account")    // test done
    .get(verifyToken,userController.viewAccount)

router.route("/:id")
    .get(verifyToken, allowedTo(userRoles.ADMIN), userController.getUserById)  // test done
    .delete(verifyToken, allowedTo(userRoles.ADMIN), userController.deleteUser)   // test done 
    .put(verifyToken, allowedTo(userRoles.ADMIN), userController.updateUser)  // test done

router.route("/")    // test done
    .get(verifyToken, allowedTo(userRoles.ADMIN), userController.getAllUser)
    
router.route("/parent/:id") // test done
    .put(verifyToken, allowedTo(userRoles.ADMIN), userController.addChildEmail)

router.route("/profileImage")     // does not work until now 
  .post(verifyToken,upload.single('profileImage'), userController.uploadImage)


 router.route("/logout")  // test done
    .post(userController.logout) 

router.route("/getChildrenEmails/:id") // test done
    .get( userController.getChildrenOfSpecificParent)

module.exports = router;