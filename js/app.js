let PAST = {};
let UI_TEXT = {};

document.addEventListener("DOMContentLoaded", async () => {
  await loadBaseData();
  await loadFutureData();
  PAST = await fetch("assets/data/past.json").then(r => r.json());
  UI_TEXT = await fetch("assets/data/ui-text.json").then(r => r.json());

  UI.setText("app-subtitle", UI_TEXT.subtitle);

  document.getElementById("analyze-btn").addEventListener("click", analyze);
});

function analyze() {
  const birthdate = document.getElementById("birthdate").value;
  if (!birthdate) return alert("生年月日を入力してください");

  const number = calcNumber(birthdate);
  const attribute = getAttribute(number);
  const action = getActionType(number);

  UI.setText("number-result", `命数：${number}`);
  UI.setText("attribute-result", `属性：${attribute.name}`);
  UI.setText("action-result", `行動タイプ：${action.name}`);

  UI.setText("past-text", PAST[number] || UI_TEXT.past_intro);
  UI.setText("present-text", UI_TEXT.present_intro);
  UI.setText("future-text", buildFuture(number, attribute.key));

  UI.show("result-section");
}
