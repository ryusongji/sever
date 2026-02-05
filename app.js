const express = require("express");
const app = express();
const { getConnection, oracledb } = require("./db");
const cors = require("cors");

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("OK");
});

app.get("/board", async (req, res) => {
  const conn = await getConnection();
  const { metaData, rows } = await conn.execute(
    `SELECT * FROM board ORDER BY 1`,
  );
  const json = JSON.stringify(rows); //자바스크립트 객체를 json이라는 문자열로 만들어줌
  res.send(json);
});

app.get("/board_update/:bno/:title/:content", async (req, res) => {
  console.log(req.params);
  const conn = await getConnection();
  const result = await conn.execute(
    `UPDATE board
        set title = :title
           , content = :content
      WHERE board_no=:bno`,
    {
      bno: req.params.bno,
      title: req.params.title,
      content: req.params.content,
    },
    { autoCommit: true },
  );
  if (result.rowsAffected) {
    res.json({ retCode: "OK" });
  } else {
    res.json({ retCode: "NG" });
  }
  res.send(result);
});

app.get("/board_delete/:bno", async (req, res) => {
  console.log(req.params.bno);
  const conn = await getConnection();
  const result = await conn.execute(
    `DELETE FROM board WHERE board_no = :bno`,
    { bno: req.params.bno },
    { autoCommit: true },
  );
  if (result.rowsAffected) {
    res.json({ retCode: "OK" });
  } else {
    res.json({ retCode: "NG" });
  }
  res.send(result);
});
app.listen(3000, () => {
  console.log("http://localhost:3000");
});

app.post("/board_insert", async (req, res) => {
  console.log(req.body);
  const { title, content, writer } = req.body;
  const conn = await getConnection();
  const result = await conn.execute(
    `INSERT INTO board(
           , board_no
           , title
           , content
           , writer)
        values(SELECT nvl((board_no),0)+1 FROM board)
           , :title
           , :content
           , :writer)
      returning board_no into :bno`,
    {
      bno: { dir: oracledb.BIND_OUT, type: oracledb.NUMBER },
      title,
      content,
      writer,
    },
    { autoCommit: true },
  );
  if (result.rowsAffected) {
    res.json({
      retCode: "OK",
      BOARD_NO: result.outBinds.bno[0],
      TITLE: title,
      WRITER: writer,
      CONTENT: content,
    });
  } else {
    res.json({ retCode: "NG" });
  }
  res.send(result);
});
