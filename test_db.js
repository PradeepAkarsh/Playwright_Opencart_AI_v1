const {executeQuery} = require('./utils/dbClient');

executeQuery("SELECT * FROM oc_customer WHERE email LIKE '%example.com%'")
  .then(r => console.log(JSON.stringify(r)))
  .catch(e => console.error(e));