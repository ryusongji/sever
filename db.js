// const obj = require("./test");
const oracledb = require("oracledb");

oracledb.outFormat = oracledb.OUT_FORMAT_OBJECT;

async function getConnection() {
  return await oracledb.getConnection({
    user: "scott",
    password: "tiger",
    connectionString: "localhost:1521/xe",
  });

  /*const result = await conn.execute(
    `delete from board where board_no = :bno`,
    // `insert into board(board_no, title, writer, content)
    //   values(:bno,:title,:writer,:content)`,
    {
      bno: 2011,
      //title: "abc",
      //writer: "adc",
      //content: "abd",
      },
      { autoCommit: true },
      );
      console.log(result); // {metaData:[], rows[];}
      const { metaData, rows } = await conn.execute(`SELECT * FROM board`);
      console.log(rows); // {metaData:[], rows[];}*/
}
module.exports = { getConnection, oracledb };
// connectFunc();
// console.log(`이름은 ${obj.name}, 나이는 ${obj.age}`);
