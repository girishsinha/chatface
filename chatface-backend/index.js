import "dotenv/config";

import { app } from './src/app.js'




app.listen(process.env.PORT || 8000, () => {
    console.log(`⚙️ Server is running at port : ${process.env.PORT}`);
})
