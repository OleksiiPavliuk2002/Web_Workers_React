self.onmessage = function (e) {
  const { data } = e.data;
  const result = Number(data) * Number(data);
  postMessage(result);
};
