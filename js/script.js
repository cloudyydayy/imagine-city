const questions = [
  {
    chapter: "บทที่ 1 - เมืองไร้สี",
    speaker: "ดวงไฟตัวน้อย",
    question: "ตื่นขึ้นมากลางเมืองที่ไร้สี สิ่งแรกที่เธอทำคือ...",
    storyTitle: "ประกายแรกที่จัตุรัส",
    storySpeaker: "ดวงไฟตัวน้อย",
    story: "แสงเล็ก ๆ ติดขึ้นกลางจัตุรัส ดวงไฟพยักหน้าแล้วนำทางเธอไปยังของที่จำเป็นสำหรับการเดินทาง",
    image: "assets/char/stand.png", 
    background: "assets/scene/scene-1.png", 
    storyBackground: "",
    answers: [
      { text: "หยิบชอล์กขึ้นมาลงสีบนกำแพง", type: "DGA" },
      { text: "จัดป้ายตัวอักษรที่ซีดให้อ่านง่ายขึ้น", type: "DGD" },
      { text: "ถามดวงไฟว่าเมืองนี้มีกติกาอะไร", type: "IGD" },
      { text: "ลองขยับของรอบตัวดูว่าทำไมทุกอย่างนิ่ง", type: "AFX" },
      { text: "เรียกคนในเมืองให้มารวมกันที่จัตุรัส", type: "DEN" }
    ]
  },
  {
    chapter: "บทที่ 1 · เมืองไร้สี",
    speaker: "ดวงไฟตัวน้อย",
    question: "ดวงไฟบอกว่าพกของไปได้แค่ชิ้นเดียว เธอเลือกหยิบ...",
    storyTitle: "ของชิ้นสำคัญ",
    storySpeaker: "ดวงไฟตัวน้อย",
    story: "ของชิ้นนั้นส่องแสงขึ้นมา พร้อมเผยเส้นทางห้าสายที่ปลายเมือง แต่ละทางมีเสียงและสีที่ยังหลงเหลืออยู่",
    image: "assets/char/walk-side.gif",
    background: "assets/scene/scene-1.png",
    storyBackground: "",
    transition: { image: "assets/scene/scene-1-to2.gif", duration: 2000 },
    answers: [
      { text: "สมุดสเก็ตช์ที่วาดได้ไม่รู้จบ", type: "DGA" },
      { text: "ชุดสีกับตัวอักษรวิเศษที่ทำให้ทุกอย่างเข้าที่", type: "DGD" },
      { text: "ตลับเกมเก่าที่ยังไม่มีใครรู้วิธีเล่น", type: "IGD" },
      { text: "กล้องฟิล์มที่ถ่ายภาพเคลื่อนไหวได้", type: "AFX" },
      { text: "ไมโครโฟนที่เสียงดังไปทั่วเมือง", type: "DEN" }
    ]
  },
  {
    chapter: "บทที่ 1 · เมืองไร้สี",
    speaker: "ดวงไฟตัวน้อย",
    question: "ที่จัตุรัสมีถนนห้าสาย เธอเดินเข้าทางที่...",
    storyTitle: "เสียงจากอีกฝั่งของแม่น้ำ",
    storySpeaker: "ดวงไฟตัวน้อย",
    story: "ปลายทางของถนนคือสะพานที่พังไปครึ่งหนึ่ง มีชาวเมืองยืนรอความช่วยเหลืออยู่อีกฝั่ง",
    image: "assets/char/walk-side.gif",
    background: "assets/scene/scene-2.png",
    storyBackground: "",
    transition: { image: "assets/scene/scene-2-to3.gif", duration: 1800 },
    answers: [
      { text: "ผนังเต็มไปด้วยภาพวาด", type: "DGA" },
      { text: "เต็มไปด้วยป้ายร้านและโลโก้", type: "DGD" },
      { text: "มีเสียงเกมกับแสงไฟหลากสี", type: "IGD" },
      { text: "มีเสียงเครื่องฉายหนังกับควันเอฟเฟกต์", type: "AFX" },
      { text: "มีเสียงเพลงและผู้คนมารวมตัวกัน", type: "DEN" }
    ]
  },
  {
    chapter: "บทที่ 2 · ปัญหาของชาวเมือง",
    speaker: "ชาวเมืองริมสะพาน",
    question: "สะพานข้ามแม่น้ำพังไปครึ่งหนึ่ง เธอจะข้ามไปยังไง?",
    storyTitle: "เพื่อนใหม่บนสะพาน",
    storySpeaker: "ชาวเมืองริมสะพาน",
    story: "ทุกคนข้ามมาถึงอีกฝั่งได้ ที่ข้างทางมีเด็กน้อยกำลังร้องไห้เพราะตัวการ์ตูนที่รักหายไป",
    image: "assets/char/stand.png",
    background: "assets/scene/scene-3.png",
    storyBackground: "",
    transition: { image: "assets/scene/scene-3-to4.gif", duration: 1800 },
    answers: [
      { text: "วาดสะพานขึ้นมาใหม่ด้วยเส้นและสีของเธอ", type: "DGA" },
      { text: "ทำป้ายเตือนและป้ายทางอ้อมให้ทุกคนเดินตาม", type: "DGD" },
      { text: "ไขกลไกของสะพานให้กลับมาทำงาน", type: "IGD" },
      { text: "ทำภาพสะพานที่ค่อย ๆ ประกอบตัวเองขึ้นมา", type: "AFX" },
      { text: "ชวนชาวเมืองมาช่วยกันซ่อมและฉลองด้วยกัน", type: "DEN" }
    ]
  },
  {
    chapter: "บทที่ 2 · ปัญหาของชาวเมือง",
    speaker: "เด็กน้อย",
    question: "เด็กน้อยร้องไห้เพราะตัวการ์ตูนที่รักหายไป เธอจะช่วยยังไง?",
    storyTitle: "ร้านเก่าที่ไม่มีใครแวะ",
    storySpeaker: "เด็กน้อย",
    story: "เด็กน้อยยิ้มได้อีกครั้ง และพาเธอไปรู้จักเจ้าของร้านเก่าแก่ที่กำลังคิดจะปิดร้าน",
    image: "assets/char/crybaby.gif",
    background: "assets/scene/dark.gif",
    storyBackground: "",
    answers: [
      { text: "วาดตัวการ์ตูนตัวนั้นขึ้นมาใหม่", type: "DGA" },
      { text: "ทำสติกเกอร์ โปสเตอร์ และของที่ระลึกให้", type: "DGD" },
      { text: "สร้างเกมเล็ก ๆ ให้เด็กได้เล่นกับตัวการ์ตูน", type: "IGD" },
      { text: "ทำให้ตัวการ์ตูนมีชีวิต เดินและพูดได้", type: "AFX" },
      { text: "ชวนเด็ก ๆ มาฟังเรื่องราวของตัวการ์ตูนด้วยกัน", type: "DEN" }
    ]
  },
  {
    chapter: "บทที่ 2 · ปัญหาของชาวเมือง",
    speaker: "เจ้าของร้านเก่าแก่",
    question: "เจ้าของร้านเก่าแก่บอกว่าไม่มีใครรู้จักร้านแล้ว เธอจะตอบว่า...",
    storyTitle: "แผนที่สู่ย่านของเธอ",
    storySpeaker: "เจ้าของร้านเก่าแก่",
    story: "ร้านกลับมามีชีวิต เจ้าของร้านมอบแผนที่ให้เธอเลือกย่านสร้างสรรค์ที่ใกล้ใจที่สุด",
    image: "assets/char/walk-side.gif",
    background: "assets/scene/scene-4.png",
    storyBackground: "",
    transition: { image: "assets/scene/scene-4-to5.gif", duration: 1800 },
    answers: [
      { text: "หนูจะวาดภาพให้ร้านมีเอกลักษณ์ไม่เหมือนใคร", type: "DGA" },
      { text: "หนูจะทำแบรนด์ใหม่ ตั้งแต่โลโก้จนถึงป้ายร้าน", type: "DGD" },
      { text: "หนูจะทำให้การเดินเข้าร้านเหมือนเล่นเกมสนุก ๆ", type: "IGD" },
      { text: "หนูจะทำคลิปแนะนำร้านที่ดูแล้วขนลุก", type: "AFX" },
      { text: "หนูจะจัดงานและช่วยโปรโมตให้คนแห่กันมา", type: "DEN" }
    ]
  },
  {
    chapter: "บทที่ 3 · ย่านของเธอ",
    speaker: "ตัวแทนย่านสร้างสรรค์ทั้งห้า",
    question: "ถ้าได้เลือกงานที่อยากทำในเมือง เธออยาก...",
    storyTitle: "ประตูหินผา",
    storySpeaker: "ตัวแทนย่านสร้างสรรค์",
    story: "ในย่านที่เธอเลือก มีประตูหินบานใหญ่ขวางทางอยู่ ผู้เฝ้าประตูขอรู้ว่าเธอพร้อมฝึกฝนอะไร",
    image: "assets/char/stand.png",
    background: "assets/scene/scene-5.png",
    storyBackground: "",
    transition: { image: "assets/scene/scene-5-to6.gif", duration: 1800 },
    answers: [
      { text: "สร้างตัวละครให้คนทั้งโลกจดจำ", type: "DGA" },
      { text: "ออกแบบโลโก้หรือหน้าตาแอปของเมือง", type: "DGD" },
      { text: "คิดกติกาและระบบให้เกมสนุก", type: "IGD" },
      { text: "สร้างตัวละคร 3D หรือฉากเอฟเฟกต์", type: "AFX" },
      { text: "คิดคอนเทนต์หรืองานที่พาทุกคนมาสนุกด้วยกัน", type: "DEN" }
    ]
  },
  {
    chapter: "ด่านทดสอบ · ประตูหินผา",
    speaker: "ผู้เฝ้าประตูหินผา",
    question: "ประตูหินถามว่า เธอพร้อมฝึกอะไรทุกวัน?",
    storyTitle: "เพื่อนร่วมทาง",
    storySpeaker: "ผู้เฝ้าประตูหินผา",
    story: "ประตูเปิดออก เธอพบเพื่อนนักเดินทางอีกสี่คน ทุกคนมีความถนัดต่างกันและกำลังหาคนช่วยวางแผน",
    image: "assets/char/walk-side.gif",
    background: "assets/scene/scene-6.png",
    storyBackground: "",
    answers: [
      { text: "วาดรูปและสังเกตโลกให้ละเอียดขึ้น", type: "DGA" },
      { text: "จัดองค์ประกอบ สี และตัวอักษรให้ลงตัว", type: "DGD" },
      { text: "คิดเป็นระบบและทำงานเป็นขั้นตอน", type: "IGD" },
      { text: "ทำให้ภาพเคลื่อนไหวและดูสมจริง", type: "AFX" },
      { text: "พูด เล่าเรื่อง และประสานคนให้ไปทางเดียวกัน", type: "DEN" }
    ]
  },
  {
    chapter: "บทที่ 4 · เพื่อนร่วมทาง",
    speaker: "เพื่อนนักเดินทางทั้งสี่",
    question: "เธอเจอนักเดินทางอีกสี่คน เธอเลือกเป็นคนที่...",
    storyTitle: "ทางแยกของทีม",
    storySpeaker: "เพื่อนนักเดินทางทั้งสี่",
    story: "ทีมเดินทางมาถึงทางแยก แต่ละคนอยากไปคนละทาง ทุกคนหันมารอฟังความเห็นของเธอ",
    image: "assets/char/stand.png",
    background: "assets/scene/scene-6.png",
    storyBackground: "",
    transition: { image: "assets/scene/scene-6-to7.gif", duration: 3000 },
    answers: [
      { text: "ช่วยวาดภาพให้ทุกคนเห็นตรงกัน", type: "DGA" },
      { text: "ทำไกด์ให้ทุกอย่างดูลงตัวและเป็นระเบียบ", type: "DGD" },
      { text: "คิดวิธีให้ทุกคนทำงานด้วยกันแล้วสนุก", type: "IGD" },
      { text: "ทำตัวอย่างสั้น ๆ ให้เห็นว่าแผนจะหน้าตาแบบไหน", type: "AFX" },
      { text: "เป็นคนกลางที่ทำให้ทุกคนอยากเดินต่อด้วยกัน", type: "DEN" }
    ]
  },
  {
    chapter: "บทที่ 4 · เพื่อนร่วมทาง",
    speaker: "เพื่อนร่วมทาง",
    question: "เพื่อน ๆ เห็นไม่ตรงกันว่าจะไปทางไหน เธอจะ...",
    storyTitle: "ไฟเทศกาลเริ่มสว่าง",
    storySpeaker: "เพื่อนร่วมทาง",
    story: "ทีมตัดสินใจร่วมกันและเดินทางต่อ จนมาถึงลานเทศกาลที่มีเวทีใหญ่รอการแสดงอยู่",
    image: "assets/char/walk-side.gif",
    background: "assets/scene/scene-7.gif",
    storyBackground: "",
    answers: [
      { text: "วาดแผนที่ให้เห็นว่าแต่ละทางไปไหนบ้าง", type: "DGA" },
      { text: "ทำตารางเปรียบเทียบให้ตัดสินใจง่ายขึ้น", type: "DGD" },
      { text: "เสนอให้ลองไปทั้งสองทางแล้วดูผลลัพธ์", type: "IGD" },
      { text: "ทำภาพจำลองให้เห็นปลายทางของแต่ละทาง", type: "AFX" },
      { text: "ฟังทุกคนก่อน แล้วหาจุดที่ทุกคนรับได้", type: "DEN" }
    ]
  },
  {
    chapter: "บทที่ 5 · คืนเทศกาล",
    speaker: "พิธีกรประจำเมือง",
    question: "เวทีใหญ่กำลังรอเธออยู่ ไฮไลต์ที่อยากมอบให้เมืองคือ...",
    storyTitle: "สีสันกลับคืนมา",
    storySpeaker: "พิธีกรประจำเมือง",
    story: "ผู้คนส่งเสียงเชียร์ แสงสีค่อย ๆ กลับคืนสู่ Imagine City เหลือเพียงคำถามสุดท้ายที่เธออยากฝากไว้",
    image: "assets/char/stand.png",
    background: "assets/scene/scene-7.gif",
    storyBackground: "",
    answers: [
      { text: "ภาพวาดขนาดยักษ์ที่คนทั้งเมืองเงยหน้ามอง", type: "DGA" },
      { text: "ภาพลักษณ์ใหม่ที่ทำให้ทุกมุมเมืองมีสไตล์", type: "DGD" },
      { text: "เกมที่คนทั้งเมืองเข้ามาเล่นพร้อมกัน", type: "IGD" },
      { text: "โชว์ภาพเคลื่อนไหวกับเอฟเฟกต์สุดตื่นตา", type: "AFX" },
      { text: "การแสดงสดที่ทุกคนมีส่วนร่วมได้", type: "DEN" }
    ]
  },
  {
    chapter: "บทที่ 5 · คืนเทศกาล",
    speaker: "ดวงไฟตัวน้อย",
    question: "เมื่อสีสันกลับมาทั่วเมือง เธออยากให้ทุกคนจำว่าเธอเป็น...",
    storyTitle: "คืนสุดท้ายกลายเป็นวันเริ่มต้น",
    storySpeaker: "ดวงไฟตัวน้อย",
    story: "ดวงไฟส่องแสงนำทางไปยังบทสรุปการเดินทางของเธอ และสาขาที่อาจพาเธอไปสร้างโลกใบต่อไป",
    image: "assets/char/stand.png",
    background: "assets/scene/scene-7.gif",
    storyBackground: "",
    answers: [
      { text: "คนที่ให้กำเนิดตัวละครที่ทุกคนรัก", type: "DGA" },
      { text: "คนที่ทำให้เมืองดูดีและมีเอกลักษณ์", type: "DGD" },
      { text: "คนที่สร้างโลกให้ทุกคนได้เข้ามาเล่น", type: "IGD" },
      { text: "คนที่ทำให้สิ่งที่ดูเป็นไปไม่ได้กลายเป็นจริง", type: "AFX" },
      { text: "คนที่ทำให้ทุกคนมารวมกันได้", type: "DEN" }
    ]
  }
];

const profiles = {
  DGA: {
    name: "นักรังสรรค์จินตนาการ",
    guide: "ศิลปินสูงวัยแห่งตรอกจินตนาการ",
    story: "ภาพวาดของเธอคือสีแรกที่ย้อมเมืองให้กลับมามีชีวิต",
    storyBeat: "เส้นสีแรกเริ่มแต้มลงบนเมือง",
    careers: "Illustrator · Character Designer · Concept Artist · Webtoon Artist",
    school: "Digital Arts",
    character: "assets/char/DGA Character.png"
  },
  DGD: {
    name: "นักสร้างอัตลักษณ์แห่งธานี",
    guide: "นักออกแบบแห่งถนนเอกลักษณ์",
    story: "ภาพลักษณ์ที่เธอออกแบบทำให้เมืองมีหน้าตาเป็นของตัวเอง",
    storyBeat: "ป้ายและสัญลักษณ์กลับมาชัดเจนขึ้น",
    careers: "Graphic Designer · Brand Designer · UI Designer · Art Director",
    school: "Digital Graphic Design",
    character: "assets/char/DGD Character.png"
  },
  IGD: {
    name: "นักสร้างเป้าหมายแห่งเกม",
    guide: "หัวหน้าสนามเกม",
    story: "ทั้งเมืองกลายเป็นสนามเล่นที่ทุกคนอยากผจญภัยต่อ",
    storyBeat: "กลไกและเส้นทางลับเริ่มทำงาน",
    careers: "Game Designer · Level Designer · Game Artist · VR/AR Designer",
    school: "Interactive and Game Design",
    character: "assets/char/IGD Character.png"
  },
  AFX: {
    name: "ผู้มอบชีวิตแด่ภาพ",
    guide: "ผู้กำกับแห่งกำแพงเรื่องราว",
    story: "ภาพเคลื่อนไหวของเธอทำให้ทั้งเมืองตื่นตะลึง",
    storyBeat: "ภาพตรงหน้าเริ่มเคลื่อนไหวราวกับมีชีวิต",
    careers: "3D Animator · VFX Artist · 3D Modeler · Compositor",
    school: "Computer Animation and Visual Effects",
    character: "assets/char/AFX Character.png"
  },
  DEN: {
    name: "ผู้รวมใจให้เป็นหนึ่ง",
    guide: "พิธีกรแห่งเวทีตัวตน",
    story: "เธอทำให้ทั้งเมืองได้ขึ้นเวทีและสนุกไปด้วยกัน",
    storyBeat: "ชาวเมืองเริ่มกลับมารวมตัวและช่วยกัน",
    careers: "Content Creator · Event Producer · Stream Producer · Community Manager",
    school: "Digital Entertainment",
    character: "assets/char/DEN Character.png"
  }
};

const introScreen = document.querySelector("#intro-screen");
const quizScreen = document.querySelector("#quiz-screen");
const storyScreen = document.querySelector("#story-screen");
const playerInfoScreen = document.querySelector("#player-info-screen");
const resultScreen = document.querySelector("#result-screen");
const playerInfoForm = document.querySelector("#player-info-form");
const questionText = document.querySelector("#question-text");
const questionSpeaker = document.querySelector("#question-speaker");
const answersContainer = document.querySelector("#answers");
const progressTrack = document.querySelector("#progress-track");
const progressFill = document.querySelector("#progress-fill");
const storyNextButton = document.querySelector("#story-next-button");
const storySpeaker = document.querySelector("#story-speaker");
const routeCount = document.querySelector("#route-count");
const resultProfileSection = document.querySelector("#result-profile-section");
const resultCharacter = document.querySelector("#result-character");
const resultProfileName = document.querySelector("#result-profile-name");
const resultCareers = document.querySelector("#result-careers");
const resultSchool = document.querySelector("#result-school");
const resultActionStatus = document.querySelector("#result-action-status");
const soundToggle = document.querySelector("#sound-btn");
const sceneArt = document.querySelector("#scene-art");
const gameStage = document.querySelector(".game-stage");
const sceneTransition = document.querySelector("#scene-transition");
const sceneTransitionImage = document.querySelector("#scene-transition-image");
const storyImage = document.querySelector("#story-img img");
const defaultStoryImage = storyImage.getAttribute("src");

let currentQuestion = 0;
let selectedType = null;
let typingTimer = null;
let audioContext = null;
let soundEnabled = true;
let isTransitioning = false;
let currentResult = null;
const choices = Object.fromEntries(Object.keys(profiles).map((type) => [type, 0]));
let answerHistory = [];

const transitionSceneSettleDelay = 300;

function showScreen(screen) {
  introScreen.hidden = screen !== "intro";
  quizScreen.hidden = screen !== "quiz";
  storyScreen.hidden = screen !== "story";
  playerInfoScreen.hidden = screen !== "player-info";
  resultScreen.hidden = screen !== "result";
  resultProfileSection.hidden = screen !== "result";
}

function setSceneBackground(path) {
  sceneArt.style.backgroundImage = path
    ? `url("${path}")`
    : "";
}

function startAudio() {
  const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextConstructor) return;
  if (!audioContext) audioContext = new AudioContextConstructor();
  if (audioContext.state === "suspended") audioContext.resume();
}

function playKeySound() {
  if (!soundEnabled || !audioContext || audioContext.state !== "running") return;

  const oscillator = audioContext.createOscillator();
  const volume = audioContext.createGain();
  const now = audioContext.currentTime;
  oscillator.type = "square";
  oscillator.frequency.value = 620 + Math.random() * 100;
  volume.gain.setValueAtTime(0.018, now);
  volume.gain.exponentialRampToValueAtTime(0.001, now + 0.035);
  oscillator.connect(volume);
  volume.connect(audioContext.destination);
  oscillator.start(now);
  oscillator.stop(now + 0.035);
}

function typeQuestion(text) {
  const parts = typeof Intl.Segmenter === "function"
    ? [...new Intl.Segmenter("th", { granularity: "grapheme" }).segment(text)].map((part) => part.segment)
    : Array.from(text);
  let index = 0;
  questionText.classList.add("is-typing");

  function typeNextPart() {
    if (index >= parts.length) {
      questionText.classList.remove("is-typing");
      answersContainer.hidden = false;
      return;
    }

    questionText.textContent += parts[index];
    if (index % 2 === 0 && parts[index].trim()) playKeySound();
    index += 1;
    typingTimer = window.setTimeout(typeNextPart, 34);
  }

  typeNextPart();
}

function setChapterLabel(chapterNumberElement, chapterTitleElement, chapter) {
  const separator = chapter.includes(" · ") ? " · " : chapter.includes(" - ") ? " - " : null;
  const [chapterNumber, chapterTitle] = separator
    ? chapter.split(separator, 2)
    : [chapter, ""];
  chapterNumberElement.textContent = chapterNumber;
  chapterTitleElement.textContent = chapterTitle;
  chapterTitleElement.hidden = !chapterTitle;
}

function renderQuestion() {
  window.clearTimeout(typingTimer);
  const item = questions[currentQuestion];
  const questionNumber = currentQuestion + 1;

  setChapterLabel(
    document.querySelector("#chapter-number"),
    document.querySelector("#chapter-title"),
    item.chapter
  );
  questionSpeaker.textContent = item.speaker;
  progressTrack.setAttribute("aria-valuemax", String(questions.length));
  progressTrack.setAttribute("aria-valuenow", String(questionNumber));
  progressFill.style.width = `${(questionNumber / questions.length) * 100}%`;
  setSceneBackground(item.background);
  storyImage.src = item.image || defaultStoryImage;
  questionText.textContent = "";
  questionText.classList.add("is-typing");
  routeCount.textContent = String(questionNumber);
  answersContainer.replaceChildren();
  answersContainer.hidden = true;
  selectedType = null;

  item.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.className = "answer";
    button.type = "button";
    button.setAttribute("aria-pressed", "false");
    button.textContent = answer.text;
    button.addEventListener("click", () => selectAnswer(answer.type));
    answersContainer.append(button);
  });

  typeQuestion(item.question);
}

function selectAnswer(type) {
  selectedType = type;
  [...answersContainer.children].forEach((button, index) => {
    const isSelected = questions[currentQuestion].answers[index].type === type;
    button.classList.toggle("is-selected", isSelected);
    button.setAttribute("aria-pressed", String(isSelected));
  });
  showStory();
}

function showStory() {
  const item = questions[currentQuestion];
  const answer = item.answers.find((choice) => choice.type === selectedType);
  if (!answer) return;

  choices[selectedType] += 1;
  answerHistory.push(selectedType);
  setSceneBackground(item.storyBackground || item.background);
  setChapterLabel(
    document.querySelector("#story-chapter-number"),
    document.querySelector("#story-chapter-title"),
    item.chapter
  );
  document.querySelector("#story-title").textContent = item.storyTitle;
  document.querySelector("#story-choice").textContent = `“${answer.text}”`;
  storySpeaker.textContent = item.storySpeaker === "ตัวแทนย่านสร้างสรรค์"
    ? profiles[selectedType].guide
    : item.storySpeaker;
  document.querySelector("#story-copy").textContent = `“${item.story} ${profiles[selectedType].storyBeat}”`;
  storyNextButton.innerHTML = currentQuestion === questions.length - 1
    ? 'ดูบทสรุปการเดินทาง'
    : 'เดินทางต่อ';
  showScreen("story");
}

function showResult(playerInformation) {
  const highestCount = Math.max(...Object.values(choices));
  const winner = [...answerHistory].reverse().find((type) => choices[type] === highestCount);
  const profile = profiles[winner];
  const title = document.querySelector("#result-title");
  const copy = document.querySelector("#result-copy");

  const resultTitle = playerInformation.name
    ? `${playerInformation.name} คือ${profile.name}!`
    : `เธอคือ${profile.name}!`;
  title.textContent = resultTitle;
  copy.textContent = profile.story;
  resultCharacter.src = profile.character;
  resultCharacter.alt = `ตัวละครสาขา ${profile.school}`;
  resultProfileName.textContent = profile.name;
  resultCareers.textContent = `อาชีพที่เกี่ยวข้อง: ${profile.careers}`;
  resultSchool.textContent = `สาขาที่เรียนได้: ${profile.school}`;
  resultActionStatus.textContent = "";
  currentResult = { title: resultTitle, profile };

  showScreen("result");
}

function wrapCanvasText(context, text, maxWidth) {
  const segments = typeof Intl.Segmenter === "function"
    ? [...new Intl.Segmenter("th", { granularity: "word" }).segment(text)].map((part) => part.segment)
    : Array.from(text);
  const lines = [];
  let line = "";

  segments.forEach((segment) => {
    const candidate = line + segment;
    if (line && context.measureText(candidate).width > maxWidth) {
      lines.push(line.trim());
      line = segment.trimStart();
    } else {
      line = candidate;
    }
  });
  if (line) lines.push(line.trim());
  return lines;
}

async function createResultImage() {
  if (!currentResult) throw new Error("ไม่มีผลลัพธ์ให้ดาวน์โหลด");

  await document.fonts.ready;
  const character = new Image();
  character.src = currentResult.profile.character;
  await new Promise((resolve, reject) => {
    character.onload = resolve;
    character.onerror = () => reject(new Error("โหลดรูปตัวละครไม่สำเร็จ"));
  });

  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1350;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("สร้างรูปผลลัพธ์ไม่สำเร็จ");

  context.fillStyle = "#201d42";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = "#fff8e9";
  context.fillRect(64, 64, 952, 1222);
  context.strokeStyle = "#ffacc7";
  context.lineWidth = 12;
  context.strokeRect(70, 70, 940, 1210);
  context.textAlign = "center";
  context.fillStyle = "#29264b";
  context.font = '36px "8bit"';
  context.fillText("IMAGINE CITY", canvas.width / 2, 145);

  const imageSize = 480;
  const imageScale = Math.min(imageSize / character.naturalWidth, imageSize / character.naturalHeight);
  const imageWidth = character.naturalWidth * imageScale;
  const imageHeight = character.naturalHeight * imageScale;
  context.drawImage(
    character,
    (canvas.width - imageWidth) / 2,
    185 + (imageSize - imageHeight) / 2,
    imageWidth,
    imageHeight
  );

  context.fillStyle = "#5c2c00";
  context.font = '34px "8bit"';
  context.fillText(currentResult.profile.name, canvas.width / 2, 735);
  context.fillStyle = "#29264b";
  context.font = '26px "8bit"';
  const titleLines = wrapCanvasText(context, currentResult.title, 840);
  titleLines.forEach((line, index) => {
    context.fillText(line, canvas.width / 2, 790 + index * 46);
  });

  context.font = '22px "8bit"';
  const schoolLines = wrapCanvasText(context, `สาขาที่เรียนได้: ${currentResult.profile.school}`, 840);
  const schoolTop = 850 + titleLines.length * 46;
  schoolLines.forEach((line, index) => {
    context.fillText(line, canvas.width / 2, schoolTop + index * 40);
  });

  context.font = '18px "8bit"';
  const careerLines = wrapCanvasText(context, `อาชีพที่เกี่ยวข้อง: ${currentResult.profile.careers}`, 840);
  const careersTop = schoolTop + schoolLines.length * 40 + 34;
  careerLines.forEach((line, index) => {
    context.fillText(line, canvas.width / 2, careersTop + index * 36);
  });

  const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
  if (!blob) throw new Error("สร้างไฟล์รูปผลลัพธ์ไม่สำเร็จ");
  return blob;
}

document.querySelector("#download-result-button").addEventListener("click", async () => {
  resultActionStatus.textContent = "";
  try {
    const blob = await createResultImage();
    const downloadUrl = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = downloadUrl;
    link.download = "imagine-city-result.png";
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
    resultActionStatus.textContent = "ดาวน์โหลดรูปผลลัพธ์แล้ว";
  } catch (error) {
    console.error("Could not download the result image.", error);
    resultActionStatus.textContent = `ดาวน์โหลดรูปไม่สำเร็จ: ${error.message}`;
  }
});

document.querySelector("#share-result-button").addEventListener("click", async () => {
  resultActionStatus.textContent = "";
  try {
    const blob = await createResultImage();
    const file = new File([blob], "imagine-city-result.png", { type: "image/png" });
    const shareData = {
      title: "ผลการเดินทาง Imagine City",
      text: currentResult.title,
      url: window.location.href
    };

    if (navigator.share) {
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        shareData.files = [file];
      }
      await navigator.share(shareData);
      resultActionStatus.textContent = "แชร์ผลลัพธ์แล้ว";
    } else if (navigator.clipboard) {
      await navigator.clipboard.writeText(`${currentResult.title} ${window.location.href}`);
      resultActionStatus.textContent = "คัดลอกผลลัพธ์และลิงก์แล้ว";
    } else {
      throw new Error("เบราว์เซอร์นี้ไม่รองรับการแชร์หรือคัดลอก");
    }
  } catch (error) {
    console.error("Could not share the result.", error);
    resultActionStatus.textContent = `แชร์ผลลัพธ์ไม่สำเร็จ: ${error.message}`;
  }
});

document.querySelector("#start-button").addEventListener("click", () => {
  startAudio();
  currentQuestion = 0;
  Object.keys(choices).forEach((type) => {
    choices[type] = 0;
  });
  answerHistory = [];
  renderQuestion();
  showScreen("quiz");
});

storyNextButton.addEventListener("click", () => {
  if (isTransitioning) return;

  if (currentQuestion < questions.length - 1) {
    const transition = questions[currentQuestion].transition;
    currentQuestion += 1;

    if (transition) {
      isTransitioning = true;
      storyNextButton.disabled = true;
      gameStage.hidden = true;
      sceneTransitionImage.src = transition.image;
      sceneTransition.hidden = false;

      window.setTimeout(() => {
        setSceneBackground(questions[currentQuestion].background);
        window.setTimeout(() => {
          renderQuestion();
          showScreen("quiz");
          sceneTransition.hidden = true;
          gameStage.hidden = false;
          storyNextButton.disabled = false;
          isTransitioning = false;
        }, transitionSceneSettleDelay);
      }, transition.duration);
      return;
    }

    renderQuestion();
    showScreen("quiz");
  } else {
    showScreen("player-info");
  }
});

playerInfoForm.addEventListener("submit", (event) => {
  event.preventDefault();
  showResult({
    name: document.querySelector("#player-name").value.trim()
  });
});

document.querySelector("#decision-factors").addEventListener("change", (event) => {
  const selectedFactors = document.querySelectorAll('#decision-factors input[type="checkbox"]:checked');
  const limitMessage = document.querySelector("#factor-limit");
  if (selectedFactors.length > 2) {
    event.target.checked = false;
    limitMessage.textContent = "เลือกได้ไม่เกิน 2 ข้อ";
  } else {
    limitMessage.textContent = "";
  }
});

document.querySelector("#restart-button").addEventListener("click", () => {
  showScreen("intro");
});

soundToggle.addEventListener("click", () => {
  soundEnabled = !soundEnabled;
  soundToggle.setAttribute("aria-pressed", String(soundEnabled));
  soundToggle.textContent = soundEnabled ? "ON" : "OFF";
  if (soundEnabled) startAudio();
});
