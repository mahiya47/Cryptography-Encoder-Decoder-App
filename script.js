const inputBox = document.querySelector("#input-box");
const outputBox = document.querySelector("#output-box");
const encryptBtn = document.querySelector("#encrypt-btn");
const decryptBtn = document.querySelector("#decrypt-btn");
const shiftkey = document.querySelector("#shift-key");
const copyBtn = document.querySelector("#copy-btn");

encryptBtn.addEventListener("click", () => {
  let textMessage = inputBox.value;
  let shiftValue = Number(shiftkey.value);
  outputBox.value = caesarCipher(textMessage, shiftValue);
});

decryptBtn.addEventListener("click", () => {
  let textMessage = inputBox.value;
  let shiftValue = Number(shiftkey.value);
  outputBox.value = caesarCipher(textMessage, -shiftValue);
});
copyBtn.addEventListener("click", () => {
  navigator.clipboard.writeText(outputBox.value);
});
function caesarCipher(text, shift) {
  let result = "";
  for (let i = 0; i < text.length; i++) {
    let charCode = text.charCodeAt(i);
    let shiftedCode = charCode + shift;
    let afterShift = String.fromCharCode(shiftedCode);
    result = result + afterShift;
  }
  return result;
}
