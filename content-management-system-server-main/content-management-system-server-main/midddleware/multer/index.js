import multer from "multer";



export const uploadhomeimages = multer({
    storage: multer.diskStorage({
        destination: (req, file, cb) => {
            let data = JSON.parse(req.body.basicInfo)
            let destinationPath = path.join(
                "uploadimages",
                "home",
                 data?.name
                
            );
            if (!fs.existsSync(destinationPath)) {
                fs.mkdirSync(destinationPath, { recursive: true }, (err) => {
                    console.log(err);
                });
            }
            cb(null, destinationPath);
        },
        filename: (req, file, cb) => {
            let newFileName = Date.now() + "_" + file.originalname;
            cb(null, newFileName);
        },
    }),
}).single("homeimg");

export const uploadaboutus = multer({
    storage: multer.diskStorage({
        destination: (req, file, cb) => {
            let data = JSON.parse(req.body.basicInfo)
            let destinationPath = path.join(
                "uploadimages",
                "about",
                 data?.name
                
            );
            if (!fs.existsSync(destinationPath)) {
                fs.mkdirSync(destinationPath, { recursive: true }, (err) => {
                    console.log(err);
                });
            }
            cb(null, destinationPath);
        },
        filename: (req, file, cb) => {
            let newFileName = Date.now() + "_" + file.originalname;
            cb(null, newFileName);
        },
    }),
}).single("aboutimg");

export const uploadattraction = multer({
    storage: multer.diskStorage({
        destination: (req, file, cb) => {
            let data = JSON.parse(req.body.basicInfo)
            let destinationPath = path.join(
                "uploadimages",
                "attraction",
                 data?.name
                
            );
            if (!fs.existsSync(destinationPath)) {
                fs.mkdirSync(destinationPath, { recursive: true }, (err) => {
                    console.log(err);
                });
            }
            cb(null, destinationPath);
        },
        filename: (req, file, cb) => {
            let newFileName = Date.now() + "_" + file.originalname;
            cb(null, newFileName);
        },
    }),
}).single("attractionimg");



export const uploadresourcegallary = multer({
    storage: multer.diskStorage({
        destination: (req, file, cb) => {
            let data = JSON.parse(req.body.basicInfo)
            let destinationPath = path.join(
                "uploadimages",
                "resource",
                 data?.name
                
            );
            if (!fs.existsSync(destinationPath)) {
                fs.mkdirSync(destinationPath, { recursive: true }, (err) => {
                    console.log(err);
                });
            }
            cb(null, destinationPath);
        },
        filename: (req, file, cb) => {
            let newFileName = Date.now() + "_" + file.originalname;
            cb(null, newFileName);
        },
    }),
}).single("gallaryimg");


