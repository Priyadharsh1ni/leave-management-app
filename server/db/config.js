const knex = require('knex')

const db =  knex({
    client : 'mysql2',
    connection : {
        host : 'localhost',
        user : 'root',
        password : 'password',
        database : "demo"
    },
})

db.raw('SELECT 1 + 1 AS solution').then((result) => {
    console.log(result);
  }).catch((error) => {
    console.error(error);
  });

module.exports = db
