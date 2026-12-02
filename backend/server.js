require("dotenv").config();
const app = require("./src/app");
const sequelize = require('./src/config/dbCon')

const startServer = () => {
  const PORT = process.env.PORT;
sequelize.authenticate().then(()=> {
    console.log("Database connected")
    app.listen(PORT, () => {
    console.log(`app is listening on PORT http://localhost:${PORT}`);
  });

}).catch((err)=> console.log("DB connection err", err))
  
};

startServer();
