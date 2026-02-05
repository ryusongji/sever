const removeBoard = (e) => {
  const tr = e.target.parentElement.parentElement;
  const bno = tr.children[0].innerText;
  fetch("http://localhost:3000/board_delete/" + bno)
    .then((resp) => resp.json())
    .then((data) => {
      console.log(data);

      if (data.retCode == "OK") {
        tr.remove();
      } else {
        alert("처리중 에러 발생");
      }
    })
    .then((error) => console.log(error));
};

function makeRow(elem = {}) {
  const tr = document.createElement("tr");
  for (let prop of ["BOARD_NO", "TITLE", "WRITER"]) {
    const td = document.createElement("td");
    td.innerHTML = elem[prop];
    tr.appendChild(td);
  }
  const td2 = document.createElement("td");
  const btn = document.createElement("button");
  const text = document.createTextNode("삭제");
  // btn.innerHTML = '삭제';
  tr.appendChild(td2);
  td2.appendChild(btn);
  btn.appendChild(text);

  btn.addEventListener("click", removeBoard);
  return tr;
}
// console.log(result.outbinds.bno[0]);
