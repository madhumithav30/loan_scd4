const metadata = require("./loan_metadata.json"); 

function getTableSchema(tableName) {
  return metadata.tables.find(t => t.table_name === tableName);
}

module.exports = {
  getTableSchema
};
