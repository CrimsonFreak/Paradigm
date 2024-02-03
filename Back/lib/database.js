const { Sequelize, DataTypes } = require("sequelize");
const sequelize = new Sequelize(process.env.DATABASE_STRING, { logging: false });

async function connect() {
  try {
    await sequelize.authenticate();
    console.log('Connection has been established successfully.');
    Player.hasMany(Game);
    Game.belongsTo(Player);
    sequelize.sync();
  } catch (error) {
    console.error('Unable to connect to the database:', error);
  }
}

const Player = sequelize.define("Player", {
  discord: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    primaryKey: true
  },
});

const Game = sequelize.define("Game", {
  character: DataTypes.STRING,
  path: {
    type: DataTypes.ARRAY(DataTypes.INTEGER),
    defaultValue: [],
    allowNull: false
  }
})

connect();

module.exports = { Player, Game };