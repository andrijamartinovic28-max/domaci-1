const currentTime = new Date().getHours();
console.log(currentTime);
let timeColor = "white";
if (currentTime >= 21 || currentTime <= 7) {
  timeColor = "darkblue";
}
function app() {
  return (
    <div
      style={{
        backgroundColor: timeColor,
      }}
    >
      <p>Hello World</p>
    </div>
  );
}
export default app;
