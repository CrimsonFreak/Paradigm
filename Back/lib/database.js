const { Sequelize, DataTypes } = require("sequelize");
const sequelize = new Sequelize(process.env.DATABASE_STRING, { logging: false });

async function connect() {
  try {
    await sequelize.authenticate();
    console.info('Connection has been established successfully.');
    Player.hasMany(Game);
    Game.belongsTo(Player);
    sequelize.sync();
  } catch (error) {
    console.error('Unable to connect to the database:', error);
  }
}

/**
 * No need for some convoluted structure here
 * One-to-many relationship from Player to Game and that's it.
 * The choices and progress of a game are stored in an array (length being the progress, and the values are the choice index for the step at this index.)
 * So yes, 2 infos are stored in a single value, yay !
 */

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