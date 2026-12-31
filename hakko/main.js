window.onload = function(){
    document.getElementById("setButton1").onclick = function(){
    document.getElementById("cssMain").href = "style.css";
    }
    document.getElementById("setButton2").onclick = function(){
    document.getElementById("cssMain").href = "stylev2.css";
    }
    document.getElementById("setButton3").onclick = function(){
        document.getElementById("cssMain").href = "stylev3.css";
        }
        document.getElementById("setButton4").onclick = function(){
        document.getElementById("cssMain").href = "stylev4.css";
        }
    document.getElementById("setButton5").onclick = function(){
        document.getElementById("cssMain").href = "stylev5.css";
        }
    }

// 選んだテーマを保存する（復元は index.html の <head> で行う）
function saveTheme(fileName) {
  try {
    localStorage.setItem("hakkoTheme", fileName);
  } catch (e) {} // 保存が使えない環境では何もしない
}
["style.css", "stylev2.css", "stylev3.css", "stylev4.css", "stylev5.css"].forEach((fileName, i) => {
  document.getElementById("setButton" + (i + 1)).addEventListener("click", () => saveTheme(fileName));
});


const cursor = document.getElementById("custom-cursor");

// モバイルは無効
if (window.matchMedia("(hover: none)").matches) {
  // 何もしない
} else {

  document.addEventListener("mousemove", (e) => {
    cursor.style.left = e.clientX + "px";
    cursor.style.top  = e.clientY + "px";
  });

  document.addEventListener("mouseover", (e) => {
    if (e.target.closest("a.memolink")) {
      document.body.classList.add("cursor-memo");
    }
    if (e.target.closest("a.otasoraWeb")) {
      document.body.classList.add("cursor-otasora");
    }
  });

  document.addEventListener("mouseout", (e) => {
    if (e.target.closest("a.memolink")) {
      document.body.classList.remove("cursor-memo");
    }
    if (e.target.closest("a.otasoraWeb")) {
      document.body.classList.remove("cursor-otasora");
    }
  });

}
