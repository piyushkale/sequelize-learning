const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("ormdb", "root", "openthis", {
  host: "localhost",
  dialect: "mysql",
});

(async () => {
  try {
    await sequelize.authenticate();
    console.log("Connection successful");
  } catch (err) {
    console.log(err);
  }
})();

module.exports = sequelize;
