let FUTURE = {};

async function loadFutureData() {
  FUTURE = await fetch("assets/data/future.json").then(r => r.json());
}

function buildFuture(number, attribute) {
  const base = FUTURE[attribute] || {};
  const trend = base.trend || "変化の兆し";
  const advice = base.advice || "焦らず流れを見ること";

  return `これからの流れは「${trend}」がテーマになります。${advice}`;
}
