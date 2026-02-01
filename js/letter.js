const modalBackdrop = document.getElementById("modalBackdrop");
const closeBtn = document.getElementById("closeModalBtn");
const openLetter = document.getElementById("openLetter");
const readBtn = document.getElementById("readBtn");
const letterText = document.getElementById("letterText");

// ✅ ข้อความจดหมาย
const MESSAGE = `
สุขสันต์วันเกิดนะคะ เติบโตขึ้นมาอีกปีแล้วน้าา ขอให้มีความสุขมากๆ ร่างกายแข็งแรง ปรารถนาสิ่งใดขอให้สมหวัง ขอให้เธอยิ้มเยอะๆ สดใสในทุกๆวัน  วันเกิดปีนี้ขอให้เธออย่าคิดมาก อย่าเครียด สั่งห้ามเลย!! และสุดท้ายขอให้เธออยู่กับเค้าไปนานๆๆเลยยย รักมากรักที่สุด เดี๋ยวก็ได้เจอกันแล้ววว อดทนไว้นะคนเก่ง💗🌷🥰🥳🎂
`;

// 🔓 เปิด modal
function openModal(){
  letterText.textContent = MESSAGE.trim();
  modalBackdrop.style.display = "flex";
}

// ❌ ปิด modal
function closeModal(){
  modalBackdrop.style.display = "none";
}

// ===== EVENTS =====
if(openLetter){
  openLetter.addEventListener("click", openModal);
}

if(readBtn){
  readBtn.addEventListener("click", openModal);
}

if(closeBtn){
  closeBtn.addEventListener("click", closeModal);
}

// กดพื้นหลังเพื่อปิด
modalBackdrop.addEventListener("click", (e)=>{
  if(e.target === modalBackdrop){
    closeModal();
  }
});
