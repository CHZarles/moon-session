const q = new URLSearchParams(location.search);
const url = q.get("url") || "";
document.getElementById("url").textContent = url;
document.title = "session · " + (q.get("title") || url);
document.getElementById("open").onclick = () => { location.href = url; };
document.getElementById("collect").onclick = async () => {
  document.getElementById("log").textContent = "已收集到收集箱，这个 session 可以关了，之后在侧边栏搜索找回。";
};
