/* app.js */

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================================================
  // 1. App State & Configurations
  // ==========================================================================
  const state = {
    theme: 'light',
    soundEnabled: true,
    activeTab: 'lesson',
    game: {
      poolBlocks: [],
      workspaceBlocks: [],
      correctSequence: [1, 2, 3, 4, 5, 6, 7, 8]
    },
    simulator: {
      currentStage: 0,
      isPlaying: false,
      timer: null,
      stages: [
        { name: "ระยะที่ 0: ดินว่างเปล่า", desc: "ดินว่างเปล่าพร้อมให้ขุดเจาะ", tip: "ขั้นตอนแรกของการปลูกกล้วยคือการขุดหลุมให้ลึกพอเหมาะประมาณ 30 ซม. นะเด็กๆ" },
        { name: "ระยะที่ 1: เตรียมหลุมและรองพื้น", desc: "ขุดหลุมลึก 30 ซม. และโรยปุ๋ยคอกรองก้นหลุม", tip: "การโรยปุ๋ยที่ก้นหลุมช่วยเตรียมสารอาหารให้รากของหน่อกล้วยดึงไปใช้ทันทีหลังจากเริ่มโตจ้า" },
        { name: "ระยะที่ 2: วางหน่อกล้วยและกลบดิน", desc: "ปลูกหน่อกล้วยลงหลุม กลบดินเรียบร้อย", tip: "หลังจากวางหน่อกล้วยแล้ว ให้กดดินเบาๆ รอบโคนต้น เพื่อไม่ให้หน่อล้มเฉียงไปมาเวลาเจอสายลม" },
        { name: "ระยะที่ 3: ต้นกล้วยเจริญเติบโต", desc: "รดน้ำดูแลแบบวนซ้ำจนแตกใบไม้ใหญ่โต", tip: "การทำงานวนซ้ำ (Loop) โดยการรดน้ำและถอนหญ้าทุกๆ สัปดาห์ จะทำให้ต้นกล้วยขยายใหญ่ขึ้นเรื่อยๆ" },
        { name: "ระยะที่ 4: ออกเครือออกปลีกล้วย", desc: "ต้นกล้วยโตเต็มที่ เริ่มออกหัวปลีและเครือกล้วยดิบสีเขียว", tip: "ในระยะนี้เรายังเก็บเกี่ยวไม่ได้นะ ต้องรอเงื่อนไขถัดไป: ผลกล้วยต้องเป็นสีเหลืองสุกก่อน" },
        { name: "ระยะที่ 5: เก็บเกี่ยวผลผลิตแสนอร่อย", desc: "เงื่อนไขเป็นจริง! กล้วยมีผลสีเหลืองทอง จึงทำการเก็บเกี่ยว", tip: "เก่งมากจ้า! เมื่อตัดเครือกล้วยแล้ว ตามตำราเกษตรต้องตัดต้นแม่ลง เพื่อให้หน่อกล้วยเล็กๆ ด้านล่างเติบโตขึ้นแทนที่" }
      ]
    },
    quiz: {
      currentQuestionIndex: 0,
      score: 0,
      studentInfo: { name: '', room: '', no: '' },
      questions: [
        {
          question: "คำว่า 'อัลกอริทึม' (Algorithm) ในทางคอมพิวเตอร์และวิทยาการคำนวณ หมายถึงอะไร?",
          options: [
            "การเล่นเกมคอมพิวเตอร์ให้ชนะ",
            "ขั้นตอนการทำงานทีละขั้นอย่างเป็นลำดับเพื่อแก้ปัญหา",
            "การดาวน์โหลดโปรแกรมลงเครื่องคอมพิวเตอร์",
            "การจับเมาส์และคีย์บอร์ดอย่างถูกวิธี"
          ],
          correctAnswer: 1
        },
        {
          question: "ก่อนที่จะวางหน่อกล้วยลงปลูกในดิน อัลกอริทึมข้อใดคือขั้นตอนแรกสุดที่ถูกต้อง?",
          options: [
            "รดน้ำต้นไม้กองใหญ่ๆ",
            "ตัดใบกล้วยออกให้เรียบร้อย",
            "ขุดดินเพื่อเตรียมหลุมลึกประมาณ 30 ซม. และใส่ปุ๋ยรองก้น",
            "ตัดต้นแม่ทิ้งทันที"
          ],
          correctAnswer: 2
        },
        {
          question: "กิจกรรม 'ต้องรดน้ำและกำจัดวัชพืชรอบๆ ต้นกล้วยทุกๆ สัปดาห์' จัดเป็นขั้นตอนวิธีแบบใด?",
          options: [
            "การทำงานแบบลำดับ (Sequence)",
            "การทำงานแบบเงื่อนไข (Selection/If-Else)",
            "การทำงานแบบวนซ้ำ (Iteration/Loop)",
            "การทำงานแบบเดาสุ่ม (Random)"
          ],
          correctAnswer: 2
        },
        {
          question: "ประโยคที่ว่า 'ถ้า (IF) กล้วยผลสุกมีสีเหลืองทอง ให้เก็บเกี่ยวเครือกล้วยได้' สิ่งใดคือ เงื่อนไข (Condition) ในประโยคนี้?",
          options: [
            "การเดินไปที่สวนกล้วย",
            "การตัดเครือกล้วย",
            "กล้วยมีผลสุกสีเหลืองทอง",
            "การขุดดินปลูกกล้วย"
          ],
          correctAnswer: 2
        },
        {
          question: "หากเราเรียงลำดับขั้นตอนอัลกอริทึมสลับไปสลับมา (เช่น นำหน่อกล้วยวางลงดินก่อนขุดรู) จะเกิดอะไรขึ้น?",
          options: [
            "ต้นกล้วยเติบโตได้ตามปกติไม่มีปัญหา",
            "ได้ผลผลิตที่อร่อยกว่าเดิม",
            "ขั้นตอนจะผิดพลาด ไม่สามารถทำงานได้สำเร็จ หรือหน่อกล้วยอาจจะตาย",
            "ประหยัดเวลาในการปลูกมากขึ้น"
          ],
          correctAnswer: 2
        }
      ]
    }
  };

  // Block definitions for game
  const blocksData = [
    { id: 1, text: "เริ่มการปลูกกล้วย 🏁", type: "start" },
    { id: 2, text: "ขุดดินลึกประมาณ 30 ซม. ⛏️", type: "action" },
    { id: 3, text: "โรยปุ๋ยรองก้นหลุม 🟤", type: "action" },
    { id: 4, text: "วางหน่อกล้วยลงหลุมและกลบดิน 🌱", type: "action" },
    { id: 5, text: "รดน้ำทันทีให้ชุ่มชื่น 💧", type: "action" },
    { id: 6, text: "วนซ้ำดูแลทุกสัปดาห์ (รดน้ำ+กำจัดวัชพืช) 🔄", type: "loop" },
    { id: 7, text: "ถ้า ผลกล้วยสุกสีเหลืองทอง -> ให้เก็บเกี่ยว! 🍌", type: "condition" },
    { id: 8, text: "จบการทำงาน 🎉", type: "end" }
  ];

  // Mascot quotes
  const mascotQuotes = [
    "รู้ไหมจ๊ะ? กล้วยน้ำว้ามีประโยชน์ต่อร่างกายมากเลยนะ!",
    "ขั้นตอนวิธี (Algorithm) ทำให้เราจัดระเบียบความคิดได้ดีขึ้นนะเด็กๆ",
    "เวลาเขียนโปรแกรมคอมพิวเตอร์ ถ้าใส่ขั้นตอนผิด คอมพิวเตอร์จะงงทันทีเลย!",
    "มาลองเล่นเกมลากวางบล็อกคำสั่งกันเถอะ สนุกสุดๆ ไปเลย!",
    "ต้นกล้วยชอบน้ำแต่ไม่ชอบดินแฉะน้ำขังนะจ๊ะ รดน้ำพอดีๆ ก็พอแล้ว"
  ];

  // ==========================================================================
  // 2. Audio Effects (Web Audio API - No files needed)
  // ==========================================================================
  let audioCtx = null;
  function playSound(type) {
    try {
      if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      }
      if (audioCtx.state === 'suspended') {
        audioCtx.resume();
      }

      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);

      const now = audioCtx.currentTime;

      if (type === 'correct') {
        // Joyful chord (Arpeggio C-E-G-C)
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(523.25, now); // C5
        osc.frequency.setValueAtTime(659.25, now + 0.1); // E5
        osc.frequency.setValueAtTime(783.99, now + 0.2); // G5
        osc.frequency.setValueAtTime(1046.50, now + 0.3); // C6
        gain.gain.setValueAtTime(0.15, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.6);
        osc.start(now);
        osc.stop(now + 0.6);
      } else if (type === 'wrong') {
        // Sad / buzzer tone (Low frequency flat sound)
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(120, now);
        osc.frequency.setValueAtTime(100, now + 0.15);
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.4);
        osc.start(now);
        osc.stop(now + 0.4);
      } else if (type === 'click') {
        // Small pop sound
        osc.type = 'sine';
        osc.frequency.setValueAtTime(600, now);
        osc.frequency.exponentialRampToValueAtTime(150, now + 0.1);
        gain.gain.setValueAtTime(0.1, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.1);
        osc.start(now);
        osc.stop(now + 0.1);
      } else if (type === 'success') {
        // Big celebration fanfare!
        const frequencies = [261.63, 329.63, 392.00, 523.25, 659.25, 783.99, 1046.50];
        frequencies.forEach((f, i) => {
          const oscFanfare = audioCtx.createOscillator();
          const gainFanfare = audioCtx.createGain();
          oscFanfare.connect(gainFanfare);
          gainFanfare.connect(audioCtx.destination);
          
          oscFanfare.type = 'sine';
          oscFanfare.frequency.setValueAtTime(f, now + (i * 0.08));
          gainFanfare.gain.setValueAtTime(0.08, now + (i * 0.08));
          gainFanfare.gain.exponentialRampToValueAtTime(0.001, now + (i * 0.08) + 0.4);
          
          oscFanfare.start(now + (i * 0.08));
          oscFanfare.stop(now + (i * 0.08) + 0.4);
        });
      }
    } catch (e) {
      console.warn("Web Audio is blocked or not supported in this browser.", e);
    }
  }

  // โหลดรายชื่อเสียงล่วงหน้าสำหรับ Google Chrome / Edge
  if ('speechSynthesis' in window) {
    window.speechSynthesis.getVoices();
    if (window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = () => {
        window.speechSynthesis.getVoices();
      };
    }
  }

  // Thai Text-to-Speech function
  function speakThai(text) {
    if (!state.soundEnabled) return;
    if ('speechSynthesis' in window) {
      // แก้ไขบั๊ก Chrome: เรียกใช้ resume ก่อนเผื่อกรณีตัวสังเคราะห์เสียงค้าง
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }
      
      window.speechSynthesis.cancel();
      
      const cleanText = text.replace(/🏁|⛏️|🟤|🌱|💧|🔄|🍌|🎉|📖|🧩|🌱|📝|🥇|🥈|🥉|🏆|👑|💡|⭐|⚽/g, '');
      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.lang = 'th-TH';
      
      // ค้นหาเสียงภาษาไทย
      const voices = window.speechSynthesis.getVoices();
      const thaiVoice = voices.find(v => v.lang.includes('th') || v.lang.includes('TH'));
      if (thaiVoice) {
        utterance.voice = thaiVoice;
      }
      
      utterance.pitch = 1.1; // เสียงโทนแหลมสดใสน่ารักขึ้นเล็กน้อยสำหรับเด็ก
      utterance.rate = 0.95;  // พูดช้าลงเล็กน้อยเพื่อให้เด็กๆ ป.4 ฟังทัน
      
      utterance.onerror = (err) => {
        console.error("Speech Synthesis Error:", err);
      };

      // แก้ไขบั๊ก Chrome: เพิ่มการดีเลย์ 50ms เพื่อให้คำสั่ง cancel ทำงานเสร็จสมบูรณ์ก่อนพูดประโยคใหม่
      setTimeout(() => {
        window.speechSynthesis.speak(utterance);
      }, 50);
    }
  }

  // ==========================================================================
  // 3. Theme Toggle & Navigation Tabs
  // ==========================================================================
  const themeToggle = document.getElementById('theme-toggle');
  const soundToggle = document.getElementById('sound-toggle');

  themeToggle.addEventListener('click', () => {
    playSound('click');
    if (state.theme === 'light') {
      state.theme = 'dark';
      document.body.className = 'theme-dark';
      themeToggle.innerHTML = '<i class="fa-solid fa-sun text-yellow"></i>';
    } else {
      state.theme = 'light';
      document.body.className = 'theme-light';
      themeToggle.innerHTML = '<i class="fa-solid fa-moon"></i>';
    }
  });

  soundToggle.addEventListener('click', () => {
    state.soundEnabled = !state.soundEnabled;
    playSound('click');
    if (state.soundEnabled) {
      soundToggle.innerHTML = '<i class="fa-solid fa-volume-high"></i>';
      soundToggle.classList.remove('muted');
      speakThai("เปิดเสียงบรรยายแล้วจ้า");
    } else {
      soundToggle.innerHTML = '<i class="fa-solid fa-volume-xmark" style="color:var(--text-muted);"></i>';
      soundToggle.classList.add('muted');
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    }
  });

  // ผูกการทำงานกับปุ่มลำโพงย่อยทั้งหมด (.btn-speak)
  document.addEventListener('click', (e) => {
    const btnSpeak = e.target.closest('.btn-speak');
    if (btnSpeak) {
      e.stopPropagation();
      playSound('click');
      const textToSpeak = btnSpeak.getAttribute('data-text');
      speakThai(textToSpeak);
    }
  });

  const navBtns = document.querySelectorAll('.nav-btn');
  const tabs = document.querySelectorAll('.tab-content');

  navBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      playSound('click');
      const targetTab = btn.getAttribute('data-tab');
      
      // Update active nav button
      navBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      // Update active tab display
      tabs.forEach(tab => {
        tab.classList.remove('active');
        if (tab.id === `tab-${targetTab}`) {
          tab.classList.add('active');
        }
      });
      state.activeTab = targetTab;
      
      // Auto-trigger setups when shifting tabs
      if (targetTab === 'game') {
        initGame();
      } else if (targetTab === 'simulator') {
        resetSimulator();
      } else if (targetTab === 'quiz') {
        resetQuiz();
      }
    });
  });

  // Mascot Bubble click bubble easter egg
  const mascot = document.getElementById('cartoon-banana-mascot');
  const mascotBubble = document.querySelector('.mascot-bubble');
  if (mascot && mascotBubble) {
    mascot.addEventListener('click', () => {
      playSound('click');
      const randomQuote = mascotQuotes[Math.floor(Math.random() * mascotQuotes.length)];
      mascotBubble.textContent = randomQuote;
      speakThai(randomQuote);
      mascot.classList.add('animate-pulse');
      setTimeout(() => mascot.classList.remove('animate-pulse'), 1000);
    });
  }

  // ==========================================================================
  // 4. Algorithm Block Coding Game Engine
  // ==========================================================================
  const blocksPool = document.getElementById('blocks-pool');
  const programWorkspace = document.getElementById('program-workspace');
  const btnClearWorkspace = document.getElementById('btn-clear-workspace');
  const btnRunProgram = document.getElementById('btn-run-program');
  const gameFeedback = document.getElementById('game-feedback');
  const btnGoToSimulator = document.getElementById('btn-go-to-simulator');

  function initGame() {
    state.game.workspaceBlocks = [];
    
    // Shuffle pool blocks
    state.game.poolBlocks = [...blocksData].sort(() => Math.random() - 0.5);
    
    renderPool();
    renderWorkspace();
    gameFeedback.classList.add('hide');
  }

  function renderPool() {
    blocksPool.innerHTML = '';
    state.game.poolBlocks.forEach(block => {
      const isAdded = state.game.workspaceBlocks.some(wb => wb.id === block.id);
      
      const blockEl = document.createElement('div');
      blockEl.className = `code-block block-${block.type} ${isAdded ? 'is-added' : ''}`;
      blockEl.innerHTML = `
        <span>${block.text}</span>
        <i class="fa-solid fa-plus-circle action-icon"></i>
      `;
      
      if (!isAdded) {
        blockEl.addEventListener('click', () => {
          playSound('click');
          addBlockToWorkspace(block);
        });
      }
      
      blocksPool.appendChild(blockEl);
    });
  }

  function renderWorkspace() {
    // If empty workspace, show placeholder
    if (state.game.workspaceBlocks.length === 0) {
      programWorkspace.innerHTML = `
        <div class="workspace-empty-state">
          <i class="fa-regular fa-folder-open"></i>
          <p>ยังไม่มีคำสั่งในโปรแกรมของคุณ<br>คลิกบล็อกจากฝั่งซ้ายเพื่อเพิ่มเลยจ้า!</p>
        </div>
      `;
      return;
    }

    programWorkspace.innerHTML = '';
    state.game.workspaceBlocks.forEach((block, index) => {
      const blockEl = document.createElement('div');
      blockEl.className = `code-block block-${block.type}`;
      blockEl.style.paddingLeft = block.type === 'loop' || block.type === 'condition' ? '30px' : '18px';
      
      blockEl.innerHTML = `
        <span><small style="opacity: 0.6; margin-right: 8px;">${index + 1}.</small> ${block.text}</span>
        <button class="remove-block-btn" title="ลบคำสั่งนี้"><i class="fa-solid fa-circle-minus"></i></button>
      `;

      blockEl.querySelector('.remove-block-btn').addEventListener('click', (e) => {
        e.stopPropagation();
        playSound('click');
        removeBlockFromWorkspace(block.id);
      });

      programWorkspace.appendChild(blockEl);
    });
  }

  function addBlockToWorkspace(block) {
    state.game.workspaceBlocks.push(block);
    renderPool();
    renderWorkspace();
    gameFeedback.classList.add('hide');
  }

  function removeBlockFromWorkspace(id) {
    state.game.workspaceBlocks = state.game.workspaceBlocks.filter(b => b.id !== id);
    renderPool();
    renderWorkspace();
    gameFeedback.classList.add('hide');
  }

  btnClearWorkspace.addEventListener('click', () => {
    playSound('click');
    initGame();
  });

  btnRunProgram.addEventListener('click', () => {
    const userSequence = state.game.workspaceBlocks.map(b => b.id);
    const correctSeq = state.game.correctSequence;
    
    gameFeedback.classList.remove('hide');
    
    // Check sequence length
    if (userSequence.length === 0) {
      playSound('wrong');
      showFeedback(false, "โปรแกรมยังว่างเปล่าอยู่เลย!", "เด็กๆ ต้องเลือกบล็อกคำสั่งมาเรียงก่อนจึงจะรันคำสั่งได้นะจ๊ะ");
      return;
    }

    if (userSequence.length < correctSeq.length) {
      playSound('wrong');
      showFeedback(false, "โอ๊ะ! คำสั่งยังไม่ครบถ้วนนะจ๊ะ", "ตรวจสอบดูสิว่าขาดขั้นตอนไหนไปหรือเปล่า? (เช่น รดน้ำ ปลูก หรือเก็บเกี่ยว)");
      return;
    }

    // Compare sequences
    let isCorrect = true;
    for (let i = 0; i < correctSeq.length; i++) {
      if (userSequence[i] !== correctSeq[i]) {
        isCorrect = false;
        break;
      }
    }

    if (isCorrect) {
      playSound('success');
      showFeedback(true, "สุดยอดไปเลยจ้า! อัลกอริทึมถูกต้อง 🎉", "เด็กๆ เขียนลำดับอัลกอริทึมการปลูกกล้วยได้สมบูรณ์แบบมาก ต้นกล้วยพร้อมเติบโตแล้ว ไปดูตัวจำลองการโตกันเลย!");
      // Highlight workspace with a nice green border glow
      programWorkspace.style.boxShadow = "0 0 20px rgba(46, 204, 113, 0.4)";
    } else {
      playSound('wrong');
      // Give smart feedback hints based on obvious errors
      let hint = "ให้เคล็ดลับ: ลำดับขั้นตอนวิธีมีความสำคัญมาก ลองตรวจดูขั้นตอนการเตรียมดินและการรดน้ำดูใหม่สิเด็กๆ";
      
      if (userSequence[0] !== 1) {
        hint = "คำใบ้: ลำดับที่ดีต้องมีจุดเริ่มต้นเสมอนะ ลองเริ่มด้วยบล็อกสีแดง 'เริ่มการปลูกกล้วย 🏁' เป็นอันดับที่ 1 สิครับ";
      } else if (userSequence[userSequence.length - 1] !== 8) {
        hint = "คำใบ้: เขียนโปรแกรมเสร็จอย่าลืมปิดท้ายด้วยบล็อก 'จบการทำงาน 🎉' เสมอนะจ๊ะ";
      } else if (userSequence.indexOf(2) > userSequence.indexOf(4)) {
        hint = "คำใบ้: เอ๊ะ! ปลูกหน่อกล้วยก่อนแล้วค่อยขุดดินไม่ได้นะเด็กๆ ต้องขุดดินก่อนปลูกครับ";
      } else if (userSequence.indexOf(3) > userSequence.indexOf(4)) {
        hint = "คำใบ้: เราต้องโรยปุ๋ยรองก้นหลุมเพื่อให้สารอาหารรากก่อนที่จะวางต้นกล้วยลงหลุมและกลบดินนะจ๊ะ";
      } else if (userSequence.indexOf(6) > userSequence.indexOf(7)) {
        hint = "คำใบ้: เราต้องบำรุงดูแลรักษาวนซ้ำในตอนที่มันกำลังโต (สัปดาห์ละครั้ง) ก่อนที่จะตรวจเงื่อนไขเพื่อเก็บเกี่ยวเมื่อมันสุกสีเหลืองนะ";
      }
      
      showFeedback(false, "ขั้นตอนยังไม่ถูกต้องนะจ๊ะ ลองอีกที!", hint);
      programWorkspace.style.boxShadow = "0 0 20px rgba(231, 76, 60, 0.3)";
    }
  });

  function showFeedback(success, title, msg) {
    const iconContainer = document.getElementById('feedback-icon-container');
    const feedbackTitle = document.getElementById('feedback-title');
    const feedbackMsg = document.getElementById('feedback-msg');
    
    if (success) {
      gameFeedback.className = "game-feedback-card glass";
      iconContainer.innerHTML = '<i class="fa-solid fa-circle-check text-green animate-pulse" style="color:#2ecc71;"></i>';
      btnGoToSimulator.style.display = 'flex';
    } else {
      gameFeedback.className = "game-feedback-card glass incorrect";
      iconContainer.innerHTML = '<i class="fa-solid fa-circle-xmark" style="color:#e74c3c;"></i>';
      btnGoToSimulator.style.display = 'none';
    }
    
    feedbackTitle.textContent = title;
    feedbackMsg.textContent = msg;
    speakThai(title + " " + msg);
  }

  btnGoToSimulator.addEventListener('click', () => {
    document.getElementById('btn-tab-simulator').click();
  });


  // ==========================================================================
  // 5. Growth Simulator Engine (Visualizing plant stage with SVG)
  // ==========================================================================
  const bananaPlant = document.getElementById('banana-plant');
  const plantSvg = document.getElementById('plant-svg');
  const stageIndicator = document.getElementById('stage-indicator');
  const activeInstruction = document.getElementById('active-instruction');
  const simulatorTip = document.getElementById('simulator-tip');
  const stagesProgress = document.getElementById('stages-progress');
  const progressDots = document.querySelectorAll('.stages-progress-bar .dot');

  const btnSimReset = document.getElementById('btn-sim-reset');
  const btnSimStep = document.getElementById('btn-sim-step');
  const btnSimPlay = document.getElementById('btn-sim-play');
  const dropletsContainer = document.getElementById('droplets-container');

  // SVG drawings templates for each stage
  const svgTemplates = {
    0: `<!-- Stage 0: Empty -->`,
    1: `<!-- Stage 1: Sucker -->
        <!-- Soil shoot -->
        <path d="M45,95 Q50,75 55,95 Z" fill="#2ecc71" stroke="#27ae60" stroke-width="2"/>
        <path d="M48,95 Q51,68 53,95 Z" fill="#58d68d" stroke="#27ae60" stroke-width="1.5"/>
        <path d="M42,95 Q47,80 50,95 Z" fill="#27ae60" />`,
    2: `<!-- Stage 2: Small Plant -->
        <!-- Stem -->
        <path d="M47,95 Q50,60 52,95 Z" fill="#82e0aa" stroke="#27ae60" stroke-width="2"/>
        <!-- Leaf Left -->
        <path d="M49,70 C30,60 35,45 48,65 Z" fill="#2ecc71" stroke="#27ae60" stroke-width="1.5"/>
        <path d="M49,70 C31,63 36,53 48,65" fill="none" stroke="#27ae60" stroke-width="1"/>
        <!-- Leaf Right -->
        <path d="M51,75 C70,68 65,50 51,70 Z" fill="#2ecc71" stroke="#27ae60" stroke-width="1.5"/>
        <path d="M51,75 C68,71 63,57 51,70" fill="none" stroke="#27ae60" stroke-width="1"/>
        <!-- Center top shoot -->
        <path d="M50,70 Q51,48 53,70 Z" fill="#58d68d" stroke="#27ae60" stroke-width="1.5"/>`,
    3: `<!-- Stage 3: Growing Tree -->
        <!-- Stem -->
        <path d="M44,95 C47,55 52,50 54,95 Z" fill="#a3e4d7" stroke="#16a085" stroke-width="3"/>
        <!-- Trunk Rings -->
        <path d="M45,80 Q50,82 53,80" fill="none" stroke="#16a085" stroke-width="1.5"/>
        <path d="M46,65 Q50,67 52,65" fill="none" stroke="#16a085" stroke-width="1.5"/>
        <!-- Leaves -->
        <!-- Left Big Leaf -->
        <path d="M48,55 C15,45 10,25 47,48 Z" fill="#2ecc71" stroke="#27ae60" stroke-width="2"/>
        <path d="M48,55 C20,49 15,35 47,48" fill="none" stroke="#27ae60" stroke-width="1.5"/>
        <!-- Right Big Leaf -->
        <path d="M52,58 C85,50 90,30 53,50 Z" fill="#2ecc71" stroke="#27ae60" stroke-width="2"/>
        <path d="M52,58 C80,53 85,39 53,50" fill="none" stroke="#27ae60" stroke-width="1.5"/>
        <!-- Top Left Leaf -->
        <path d="M49,48 C25,25 35,15 48,40 Z" fill="#27ae60" stroke="#1e8449" stroke-width="2"/>
        <!-- Top Right Leaf -->
        <path d="M51,48 C75,25 65,15 51,40 Z" fill="#27ae60" stroke="#1e8449" stroke-width="2"/>`,
    4: `<!-- Stage 4: Adult Tree & Green Bunch -->
        <!-- Trunk -->
        <path d="M42,95 C45,45 53,40 55,95 Z" fill="#8d6e63" stroke="#5d4037" stroke-width="3"/>
        <path d="M43,80 Q48,82 53,80" fill="none" stroke="#5d4037" stroke-width="1.5"/>
        <path d="M44,65 Q48,67 52,65" fill="none" stroke="#5d4037" stroke-width="1.5"/>
        <path d="M45,50 Q48,52 51,50" fill="none" stroke="#5d4037" stroke-width="1.5"/>
        <!-- Leaves -->
        <!-- Left Leaf Low -->
        <path d="M46,45 C0,45 5,15 46,38 Z" fill="#2ecc71" stroke="#1e8449" stroke-width="2.5"/>
        <path d="M46,45 Q20,38 46,38" fill="none" stroke="#1e8449" stroke-width="1.5"/>
        <!-- Right Leaf Low -->
        <path d="M52,47 C98,47 95,17 52,40 Z" fill="#2ecc71" stroke="#1e8449" stroke-width="2.5"/>
        <path d="M52,47 Q78,40 52,40" fill="none" stroke="#1e8449" stroke-width="1.5"/>
        <!-- Top Left Leaf -->
        <path d="M47,38 C15,10 30,-5 48,30 Z" fill="#27ae60" stroke="#196f3d" stroke-width="2.5"/>
        <!-- Top Right Leaf -->
        <path d="M51,38 C85,10 70,-5 50,30 Z" fill="#27ae60" stroke="#196f3d" stroke-width="2.5"/>
        
        <!-- Banana Bunch Stem (Fruit stalk) -->
        <path d="M48,42 Q40,48 35,60" fill="none" stroke="#5d4037" stroke-width="4" stroke-linecap="round"/>
        <!-- Banana Heart (หัวปลี) -->
        <path d="M35,60 C32,60 30,68 35,75 C40,68 38,60 35,60 Z" fill="#78281f" stroke="#4a121a" stroke-width="1.5"/>
        <!-- Green Bananas (กล้วยดิบ) -->
        <path d="M45,45 Q40,50 35,46" fill="none" stroke="#229954" stroke-width="6" stroke-linecap="round"/>
        <path d="M44,49 Q38,54 34,49" fill="none" stroke="#229954" stroke-width="6" stroke-linecap="round"/>
        <path d="M43,53 Q37,58 33,52" fill="none" stroke="#229954" stroke-width="6" stroke-linecap="round"/>`,
    5: `<!-- Stage 5: Ripe & Ready -->
        <!-- Trunk -->
        <path d="M42,95 C45,45 53,40 55,95 Z" fill="#8d6e63" stroke="#5d4037" stroke-width="3"/>
        <path d="M43,80 Q48,82 53,80" fill="none" stroke="#5d4037" stroke-width="1.5"/>
        <path d="M44,65 Q48,67 52,65" fill="none" stroke="#5d4037" stroke-width="1.5"/>
        <path d="M45,50 Q48,52 51,50" fill="none" stroke="#5d4037" stroke-width="1.5"/>
        <!-- Leaves -->
        <path d="M46,45 C0,45 5,15 46,38 Z" fill="#2ecc71" stroke="#1e8449" stroke-width="2.5"/>
        <path d="M46,45 Q20,38 46,38" fill="none" stroke="#1e8449" stroke-width="1.5"/>
        <path d="M52,47 C98,47 95,17 52,40 Z" fill="#2ecc71" stroke="#1e8449" stroke-width="2.5"/>
        <path d="M52,47 Q78,40 52,40" fill="none" stroke="#1e8449" stroke-width="1.5"/>
        <path d="M47,38 C15,10 30,-5 48,30 Z" fill="#27ae60" stroke="#196f3d" stroke-width="2.5"/>
        <path d="M51,38 C85,10 70,-5 50,30 Z" fill="#27ae60" stroke="#196f3d" stroke-width="2.5"/>
        
        <!-- Banana Bunch Stem -->
        <path d="M48,42 Q40,48 35,60" fill="none" stroke="#5d4037" stroke-width="4" stroke-linecap="round"/>
        <!-- Withered Banana Heart -->
        <path d="M35,60 C33,60 32,66 35,70 C38,66 37,60 35,60 Z" fill="#5c2016" stroke="#2e0a0d" stroke-width="1.5"/>
        <!-- Yellow Bananas (กล้วยสุกเหลือง) -->
        <path d="M45,45 Q40,50 35,46" fill="none" stroke="#f1c40f" stroke-width="6" stroke-linecap="round"/>
        <path d="M44,49 Q38,54 34,49" fill="none" stroke="#f1c40f" stroke-width="6" stroke-linecap="round"/>
        <path d="M43,53 Q37,58 33,52" fill="none" stroke="#f1c40f" stroke-width="6" stroke-linecap="round"/>
        <!-- Ripe Highlight Sparkles -->
        <path d="M26,45 L28,47 M25,48 L27,48 M27,51 L29,49" fill="none" stroke="#f1c40f" stroke-width="2" stroke-linecap="round"/>
        <path d="M50,40 L52,42 M49,43 L51,43" fill="none" stroke="#f1c40f" stroke-width="2" stroke-linecap="round"/>`
  };

  function updateSimulatorUI() {
    const stage = state.simulator.currentStage;
    const stageInfo = state.simulator.stages[stage];
    
    // Update SVG Drawing
    plantSvg.innerHTML = svgTemplates[stage] || '';
    
    // Update Classes on plant container
    bananaPlant.className = `banana-plant stage-${stage}`;
    
    // Show/hide soil hole
    const soilHole = document.getElementById('soil-hole');
    if (stage >= 1) {
      soilHole.classList.remove('hide');
    } else {
      soilHole.classList.add('hide');
    }

    // Update texts
    stageIndicator.innerHTML = `<i class="fa-solid fa-circle-info"></i> ${stageInfo.name}`;
    simulatorTip.innerHTML = `<strong>💡 เคล็ดลับน่ารู้:</strong> ${stageInfo.tip}`;
    
    // Update timeline descriptions
    let instText = "";
    switch(stage) {
      case 0:
        instText = '<i class="fa-solid fa-list-ol"></i> คำสั่งถัดไป: ขุดหลุมกว้าง 30 ซม. และโรยปุ๋ยคอก';
        break;
      case 1:
        instText = '<i class="fa-solid fa-seedling"></i> คำสั่งถัดไป: นำหน่อกล้วยลงหลุม ปลูกและกลบดิน';
        break;
      case 2:
        instText = '<i class="fa-solid fa-droplet"></i> คำสั่งถัดไป: รดน้ำรอบโคนต้นกล้วยให้ชุ่มฉ่ำ';
        break;
      case 3:
        instText = '<i class="fa-solid fa-repeat"></i> กำลังทำงานวนซ้ำ (Loop): ดูแลรดน้ำ ถอนหญ้าทุกสัปดาห์';
        break;
      case 4:
        instText = '<i class="fa-solid fa-code-branch"></i> ตรวจสอบเงื่อนไข (If): ถ้ากล้วยสุกสีเหลืองทอง ให้เก็บเกี่ยว';
        break;
      case 5:
        instText = '<i class="fa-solid fa-circle-check text-green"></i> อัลกอริทึมทำงานเสร็จสิ้นสมบูรณ์ เก็บกล้วยแล้ว! 🍌';
        break;
    }
    activeInstruction.innerHTML = instText;

    // Update progress bar width
    const percentage = (stage / (state.simulator.stages.length - 1)) * 100;
    stagesProgress.style.width = `${percentage}%`;

    // Update dots active classes
    progressDots.forEach(dot => {
      const dotStage = parseInt(dot.getAttribute('data-stage'));
      if (dotStage <= stage) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });

    // Trigger rain animation during watering stage (Stage 2 to 3 transition)
    if (stage === 2 && state.simulator.isPlaying) {
      startRainAnimation();
    } else {
      stopRainAnimation();
    }

    // ออกเสียงพูดบรรยายภาษาไทยในแต่ละระยะ
    if (state.simulator.isPlaying) {
      speakThai(stageInfo.name);
    } else {
      // เมื่อก้าวทีละขั้น ให้อ่านทั้งชื่อระยะและขั้นตอนเพื่อความชัดเจน
      speakThai(stageInfo.name + " " + stageInfo.desc);
    }
  }

  function startRainAnimation() {
    dropletsContainer.innerHTML = '';
    const numDroplets = 40;
    for (let i = 0; i < numDroplets; i++) {
      const drop = document.createElement('div');
      drop.className = 'droplet';
      drop.style.left = `${Math.random() * 100}%`;
      drop.style.animationDelay = `${Math.random() * 0.8}s`;
      drop.style.animationDuration = `${0.5 + Math.random() * 0.5}s`;
      dropletsContainer.appendChild(drop);
    }
  }

  function stopRainAnimation() {
    dropletsContainer.innerHTML = '';
  }

  function resetSimulator() {
    if (state.simulator.timer) {
      clearInterval(state.simulator.timer);
    }
    state.simulator.currentStage = 0;
    state.simulator.isPlaying = false;
    btnSimPlay.innerHTML = '<i class="fa-solid fa-play"></i> รันอัตโนมัติ';
    updateSimulatorUI();
  }

  function stepSimulator() {
    if (state.simulator.currentStage < state.simulator.stages.length - 1) {
      state.simulator.currentStage++;
      playSound('click');
      updateSimulatorUI();
      if (state.simulator.currentStage === state.simulator.stages.length - 1) {
        playSound('success');
      }
    } else {
      resetSimulator();
    }
  }

  function playSimulatorAuto() {
    if (state.simulator.isPlaying) {
      // Pause
      clearInterval(state.simulator.timer);
      state.simulator.isPlaying = false;
      btnSimPlay.innerHTML = '<i class="fa-solid fa-play"></i> รันอัตโนมัติ';
      playSound('click');
    } else {
      // Play
      playSound('click');
      state.simulator.isPlaying = true;
      btnSimPlay.innerHTML = '<i class="fa-solid fa-pause"></i> หยุดชั่วคราว';
      
      if (state.simulator.currentStage === state.simulator.stages.length - 1) {
        state.simulator.currentStage = 0;
        updateSimulatorUI();
      }

      state.simulator.timer = setInterval(() => {
        if (state.simulator.currentStage < state.simulator.stages.length - 1) {
          state.simulator.currentStage++;
          updateSimulatorUI();
          if (state.simulator.currentStage === state.simulator.stages.length - 1) {
            clearInterval(state.simulator.timer);
            state.simulator.isPlaying = false;
            btnSimPlay.innerHTML = '<i class="fa-solid fa-play"></i> รันอัตโนมัติ';
            playSound('success');
          }
        }
      }, 2000);
    }
  }

  // Bind simulator control buttons
  btnSimReset.addEventListener('click', () => {
    playSound('click');
    resetSimulator();
  });
  btnSimStep.addEventListener('click', stepSimulator);
  btnSimPlay.addEventListener('click', playSimulatorAuto);

  // Bind clicks directly on progress timeline dots
  progressDots.forEach(dot => {
    dot.addEventListener('click', () => {
      playSound('click');
      const clickedStage = parseInt(dot.getAttribute('data-stage'));
      state.simulator.currentStage = clickedStage;
      if (state.simulator.isPlaying) {
        clearInterval(state.simulator.timer);
        state.simulator.isPlaying = false;
        btnSimPlay.innerHTML = '<i class="fa-solid fa-play"></i> รันอัตโนมัติ';
      }
      updateSimulatorUI();
      if (clickedStage === state.simulator.stages.length - 1) {
        playSound('success');
      }
    });
  });


  // ==========================================================================
  // 6. Interactive Quiz Engine
  // ==========================================================================
  const quizScreenStart = document.getElementById('quiz-screen-start');
  const quizScreenQuestion = document.getElementById('quiz-screen-question');
  const quizScreenResult = document.getElementById('quiz-screen-result');
  const btnStartQuiz = document.getElementById('btn-start-quiz');
  const btnRestartQuiz = document.getElementById('btn-restart-quiz');
  const quizQuestionNumber = document.getElementById('quiz-question-number');
  const quizProgressbar = document.getElementById('quiz-progressbar');
  const quizCurrentScore = document.getElementById('quiz-current-score');
  const quizQuestionText = document.getElementById('quiz-question-text');
  const quizOptions = document.getElementById('quiz-options');
  const resultIconContainer = document.getElementById('result-icon-container');
  const resultTitle = document.getElementById('result-title');
  const resultSummary = document.getElementById('result-summary');
  const achievementBadge = document.getElementById('achievement-badge');

  // ส่วนแสดงผล QR Code และตั้งค่าของคุณครู
  const qrCodeSection = document.getElementById('qr-code-section');
  const qrCodeImageContainer = document.getElementById('qr-code-image-container');
  const btnToggleTeacherConfig = document.getElementById('btn-toggle-teacher-config');
  const teacherConfigForm = document.getElementById('teacher-config-form');
  const inputTeacherUrl = document.getElementById('input-teacher-url');
  const btnSaveTeacherConfig = document.getElementById('btn-save-teacher-config');

  // ดึงค่าลิงก์ระบบส่งคะแนนจาก URL Query Parameter (เช่น ?form=...) หรือจาก LocalStorage
  const urlParams = new URLSearchParams(window.location.search);
  let teacherSystemUrl = urlParams.get('form') || localStorage.getItem('banana_teacher_url') || '';

  function resetQuiz() {
    state.quiz.currentQuestionIndex = 0;
    state.quiz.score = 0;
    
    const nameInput = document.getElementById('input-student-name');
    const roomInput = document.getElementById('input-student-room');
    const noInput = document.getElementById('input-student-no');
    
    if (nameInput) {
      nameInput.value = state.quiz.studentInfo.name || '';
      nameInput.classList.remove('input-error');
    }
    if (roomInput) {
      roomInput.value = state.quiz.studentInfo.room || '';
      roomInput.classList.remove('input-error');
    }
    if (noInput) {
      noInput.value = state.quiz.studentInfo.no || '';
      noInput.classList.remove('input-error');
    }
    
    quizCurrentScore.textContent = "0 / 5 คะแนน";
    quizScreenStart.classList.add('active');
    quizScreenQuestion.classList.remove('active');
    quizScreenResult.classList.remove('active');
  }

  function startQuiz() {
    const nameInput = document.getElementById('input-student-name');
    const roomInput = document.getElementById('input-student-room');
    const noInput = document.getElementById('input-student-no');
    
    if (nameInput) nameInput.classList.remove('input-error');
    if (roomInput) roomInput.classList.remove('input-error');
    if (noInput) noInput.classList.remove('input-error');
    
    const nameVal = nameInput ? nameInput.value.trim() : '';
    const roomVal = roomInput ? roomInput.value.trim() : '';
    const noVal = noInput ? noInput.value.trim() : '';
    
    let hasError = false;
    
    if (!nameVal) {
      if (nameInput) nameInput.classList.add('input-error');
      hasError = true;
    }
    if (!roomVal) {
      if (roomInput) roomInput.classList.add('input-error');
      hasError = true;
    }
    if (!noVal || isNaN(noVal) || parseInt(noVal) <= 0) {
      if (noInput) noInput.classList.add('input-error');
      hasError = true;
    }
    
    if (hasError) {
      playSound('wrong');
      speakThai("กรุณากรอกข้อมูลของเด็กๆ ให้ครบถ้วนก่อนเริ่มทำแบบทดสอบนะคะ");
      alert("กรุณากรอกข้อมูล (ชื่อ-นามสกุล, ห้องเรียน, เลขที่) ให้ถูกต้องครบถ้วนก่อนเริ่มทำแบบทดสอบจ้า");
      return;
    }
    
    // Save info
    state.quiz.studentInfo.name = nameVal;
    state.quiz.studentInfo.room = roomVal;
    state.quiz.studentInfo.no = noVal;
    
    playSound('click');
    quizScreenStart.classList.remove('active');
    quizScreenQuestion.classList.add('active');
    quizScreenResult.classList.remove('active');
    showQuestion();
  }

  function showQuestion() {
    const qIndex = state.quiz.currentQuestionIndex;
    const questionData = state.quiz.questions[qIndex];
    
    quizQuestionNumber.textContent = `ข้อที่ ${qIndex + 1} จาก ${state.quiz.questions.length}`;
    
    const progressPercent = ((qIndex + 1) / state.quiz.questions.length) * 100;
    quizProgressbar.style.width = `${progressPercent}%`;
    
    quizCurrentScore.textContent = `${state.quiz.score} / 5 คะแนน`;
    quizQuestionText.innerHTML = `${questionData.question} <button class="btn-speak" data-text="${questionData.question}"><i class="fa-solid fa-volume-high"></i></button>`;
    speakThai(questionData.question);
    
    quizOptions.innerHTML = '';
    
    questionData.options.forEach((option, index) => {
      const optionBtn = document.createElement('button');
      optionBtn.className = 'quiz-option';
      
      const badgeLetter = String.fromCharCode(65 + index); // A, B, C, D
      
      optionBtn.innerHTML = `
        <span><strong style="color:var(--primary-green-dark); margin-right:8px;">${badgeLetter}.</strong> ${option}</span>
        <span class="option-badge">${badgeLetter}</span>
      `;
      
      optionBtn.addEventListener('click', () => handleOptionClick(index, optionBtn));
      quizOptions.appendChild(optionBtn);
    });
  }

  function handleOptionClick(selectedIndex, optionBtn) {
    const qIndex = state.quiz.currentQuestionIndex;
    const questionData = state.quiz.questions[qIndex];
    const optionsButtons = quizOptions.querySelectorAll('.quiz-option');
    
    // Disable all options buttons to prevent multiple clicks
    optionsButtons.forEach(btn => btn.style.pointerEvents = 'none');
    
    const correctIndex = questionData.correctAnswer;
    
    if (selectedIndex === correctIndex) {
      playSound('correct');
      state.quiz.score++;
      optionBtn.classList.add('correct');
      quizCurrentScore.textContent = `${state.quiz.score} / 5 คะแนน`;
    } else {
      playSound('wrong');
      optionBtn.classList.add('wrong');
      // Highlight the correct option
      optionsButtons[correctIndex].classList.add('correct');
    }
    
    // Wait for 2 seconds before showing next question or results
    setTimeout(() => {
      if (state.quiz.currentQuestionIndex < state.quiz.questions.length - 1) {
        state.quiz.currentQuestionIndex++;
        showQuestion();
      } else {
        showQuizResults();
      }
    }, 2000);
  }

  function drawCertificateCanvas(name, room, no, score, callback) {
    const canvas = document.createElement('canvas');
    canvas.width = 800;
    canvas.height = 560;
    const ctx = canvas.getContext('2d');

    // 1. Draw background gradient
    const grad = ctx.createLinearGradient(0, 0, 800, 560);
    grad.addColorStop(0, '#f9fbe7'); // Soft lime light
    grad.addColorStop(1, '#e8f5e9'); // Soft green light
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 800, 560);

    // 2. Draw border
    ctx.strokeStyle = '#f1c40f'; // Gold border
    ctx.lineWidth = 10;
    ctx.strokeRect(15, 15, 770, 530);

    ctx.strokeStyle = '#2ecc71'; // Green inner line
    ctx.lineWidth = 2;
    ctx.strokeRect(25, 25, 750, 510);

    // 3. Draw decorative corners (Gold stars)
    ctx.fillStyle = '#f1c40f';
    ctx.font = '24px Arial';
    ctx.fillText('⭐', 35, 60);
    ctx.fillText('⭐', 735, 60);
    ctx.fillText('⭐', 35, 520);
    ctx.fillText('⭐', 735, 520);

    // 4. Certificate Header
    ctx.textAlign = 'center';
    ctx.fillStyle = '#1b5e20';
    ctx.font = "bold 32px 'Mitr', 'Sarabun', sans-serif";
    ctx.fillText('เกียรติบัตรผู้เชี่ยวชาญการปลูกกล้วย 🍌', 400, 90);

    ctx.fillStyle = '#7f8c8d';
    ctx.font = "16px 'Sarabun', sans-serif";
    ctx.fillText('ขอมอบเกียรติบัตรฉบับนี้เพื่อแสดงว่า', 400, 140);

    // 5. Student Name (Large and bold)
    ctx.fillStyle = '#27ae60';
    ctx.font = "bold 38px 'Mitr', 'Sarabun', sans-serif";
    ctx.fillText(name, 400, 210);

    // 6. Student Room & Number
    ctx.fillStyle = '#2c3e50';
    ctx.font = "bold 20px 'Sarabun', sans-serif";
    ctx.fillText(`ชั้นเรียน ป.${room}   เลขที่ ${no}`, 400, 260);

    // 7. Achievement Text
    ctx.fillStyle = '#555';
    ctx.font = "18px 'Sarabun', sans-serif";
    ctx.fillText('ได้ผ่านการทดสอบวัดความรู้อัลกอริทึมขั้นตอนวิธีเรื่องการปลูกกล้วย', 400, 315);
    ctx.fillText('สำหรับระดับชั้นประถมศึกษาปีที่ 4 ด้วยคะแนนยอดเยี่ยม', 400, 345);

    // 8. Score Badge (Big gold block)
    ctx.fillStyle = '#f39c12';
    ctx.font = "bold 24px 'Mitr', 'Sarabun', sans-serif";
    ctx.fillText(`ได้คะแนน ${score} เต็ม 5 คะแนน`, 400, 405);

    // 9. Signatures
    ctx.strokeStyle = '#bdc3c7';
    ctx.lineWidth = 1.5;
    
    // Teacher Signature Line
    ctx.beginPath();
    ctx.moveTo(150, 480);
    ctx.lineTo(320, 480);
    ctx.stroke();

    // Mascot Signature Line
    ctx.beginPath();
    ctx.moveTo(480, 480);
    ctx.lineTo(650, 480);
    ctx.stroke();

    ctx.fillStyle = '#7f8c8d';
    ctx.font = "italic 15px 'Sarabun', sans-serif";
    ctx.fillText('(ลงชื่อ) ........................................', 235, 470);
    ctx.fillText('คุณครูผู้สอนประจำวิชา', 235, 500);

    ctx.fillStyle = '#27ae60';
    ctx.font = "bold 16px 'Mitr', sans-serif";
    ctx.fillText('พี่กล้วยหอม 🍌', 565, 465);
    ctx.fillStyle = '#7f8c8d';
    ctx.font = "italic 15px 'Sarabun', sans-serif";
    ctx.fillText('ผู้ช่วยสอนการคำนวณกล้วยๆ', 565, 500);

    // Callback with image URL and Blob
    canvas.toBlob((blob) => {
      const dataUrl = canvas.toDataURL('image/png');
      callback(dataUrl, blob);
    }, 'image/png');
  }

  function submitScoreAndCertificateDirectly(certificateBlob, score) {
    const btnSubmit = document.getElementById('btn-submit-score-cloud');
    const statusText = document.getElementById('submit-cloud-status');
    
    if (!teacherSystemUrl) {
      statusText.style.color = '#e74c3c';
      statusText.textContent = '❌ ไม่พบข้อมูลลิงก์ระบบส่งคะแนนของคุณครู กรุณาให้นักเรียนยื่น QR Code ด้านล่างนี้ให้คุณครูสแกนลงคะแนนแทนจ้า';
      return;
    }

    btnSubmit.disabled = true;
    btnSubmit.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> <span>กำลังอัปโหลดส่งงาน...</span>';
    statusText.style.color = 'var(--text-muted)';
    statusText.textContent = '⏳ กำลังอัปโหลดข้อมูลคะแนนและไฟล์เกียรติบัตรไปยังเครื่องคุณครู...';

    const formData = new FormData();
    formData.append('student_id', ''); 
    formData.append('name', state.quiz.studentInfo.name);
    formData.append('room', state.quiz.studentInfo.room);
    formData.append('no', state.quiz.studentInfo.no);
    formData.append('score', score);
    formData.append('assignment_id', 'BANANA01');
    formData.append('file', certificateBlob, `เกียรติบัตร_${state.quiz.studentInfo.name.replace(/\s+/g, '_')}.png`);

    fetch(teacherSystemUrl, {
      method: 'POST',
      body: formData
    })
    .then(response => {
      if (!response.ok) {
        throw new Error('HTTP error ' + response.status);
      }
      return response.json();
    })
    .then(data => {
      if (data.success) {
        playSound('success');
        btnSubmit.style.backgroundColor = '#2ecc71';
        btnSubmit.innerHTML = '<i class="fa-solid fa-circle-check"></i> <span>ส่งผลงานและคะแนนสำเร็จแล้ว! 🎉</span>';
        statusText.style.color = '#27ae60';
        statusText.textContent = '✔️ ระบบส่งงานคุณครูบันทึกคะแนนสอบ 5 คะแนน และไฟล์ภาพเกียรติบัตรของเด็กๆ เรียบร้อยแล้วจ้า คุณครูไม่ต้องสแกนแล้วนะครับ!';
        speakThai("ส่งผลงานและคะแนนเข้าระบบคุณครูสำเร็จแล้วจ้า");
      } else {
        throw new Error(data.message || 'บันทึกล้มเหลว');
      }
    })
    .catch(err => {
      console.error('Submit failed:', err);
      playSound('wrong');
      btnSubmit.style.backgroundColor = '#e74c3c';
      btnSubmit.innerHTML = '<i class="fa-solid fa-circle-xmark"></i> <span>ส่งออนไลน์ล้มเหลว (ให้คุณครูสแกนแทน)</span>';
      statusText.style.color = '#e74c3c';
      statusText.textContent = '❌ ไม่สามารถเชื่อมต่อกับเครื่องคุณครูได้โดยตรง (เครื่องครูอาจออฟไลน์อยู่) \nให้นักเรียนยื่นคิวอาร์โค้ดด้านล่างนี้ให้คุณครูสแกนลงคะแนนแทนจ้า 📱';
      speakThai("ส่งออนไลน์ล้มเหลว ให้คุณครูสแกนคิวอาร์โค้ดแทนนะคะ");
    });
  }

  function showQuizResults() {
    playSound('success');
    quizScreenQuestion.classList.remove('active');
    quizScreenResult.classList.add('active');
    
    const finalScore = state.quiz.score;
    const totalQuestions = state.quiz.questions.length;
    
    resultSummary.textContent = `เด็กๆ ตอบคำถามได้ถูกต้อง ${finalScore} จาก ${totalQuestions} ข้อ (ได้คะแนน ${finalScore} จาก 5 คะแนน)`;
    
    let title = "";
    let icon = "";
    let badgeText = "";
    
    if (finalScore === totalQuestions) {
      title = "เก่งกาจระดับเทพกล้วย! 👑";
      icon = '<i class="fa-solid fa-trophy yellow-trophy animate-pulse" style="font-size: 6rem;"></i>';
      badgeText = '<span class="achievement-label">🏆 ถ้วยรางวัลเกียรติยศระดับกล้วยยอดเยี่ยม!</span>';
    } else if (finalScore >= 3) {
      title = "ยอดเยี่ยมมากคนเก่ง! 🌟";
      icon = '<i class="fa-solid fa-medal text-yellow" style="font-size: 6rem; color:#f1c40f;"></i>';
      badgeText = '<span class="achievement-label">🥈 เหรียญเงินเด็กดีความรู้กล้วยๆ!</span>';
    } else if (finalScore >= 1) {
      title = "มีความพยายามดีมากจ้า! 👍";
      icon = '<i class="fa-solid fa-award text-blue" style="font-size: 6rem; color:#5dade2;"></i>';
      badgeText = '<span class="achievement-label">🥉 เหรียญทองแดงเพื่อการเรียนรู้!</span>';
    } else {
      title = "พยายามต่อไปนะลูก! 💪";
      icon = '<i class="fa-solid fa-heart-pulse text-red animate-pulse" style="font-size: 6rem; color:#e74c3c;"></i>';
      badgeText = '<span class="achievement-label" style="background-color:#ccc; color:#333;">🌱 มาทบทวนบทเรียนแล้วลองอีกครั้งนะ</span>';
    }
    
    resultTitle.textContent = title;
    resultIconContainer.innerHTML = icon;
    achievementBadge.innerHTML = badgeText;
    
    speakThai(title + " " + resultSummary.textContent);

    const studentName = state.quiz.studentInfo.name || 'ผู้เรียน';
    const studentRoom = state.quiz.studentInfo.room || 'ป.4';
    const studentNo = state.quiz.studentInfo.no || '-';

    // วาดเกียรติบัตรและผูกการทำงานปุ่มส่งตรงเข้าหลังบ้านครู
    const certificateSection = document.getElementById('certificate-section');
    const certificateImg = document.getElementById('certificate-img');
    const btnSubmitScoreCloud = document.getElementById('btn-submit-score-cloud');
    const submitCloudStatus = document.getElementById('submit-cloud-status');

    if (certificateSection && certificateImg) {
      certificateSection.classList.remove('hide');
      submitCloudStatus.textContent = '';
      btnSubmitScoreCloud.disabled = false;
      btnSubmitScoreCloud.style.backgroundColor = 'var(--primary-green-dark)';
      btnSubmitScoreCloud.innerHTML = '<i class="fa-solid fa-paper-plane"></i> <span>ส่งคะแนนและเกียรติบัตรเข้าระบบของคุณครู</span>';

      drawCertificateCanvas(studentName, studentRoom, studentNo, finalScore, (dataUrl, blob) => {
        certificateImg.src = dataUrl;

        // เชื่อมโยงปุ่มคลิกอัปโหลดตรง
        btnSubmitScoreCloud.onclick = () => {
          submitScoreAndCertificateDirectly(blob, finalScore);
        };
      });
    }

    // ==========================================
    // ตรรกะสร้าง QR Code ส่งคะแนนเข้าระบบคุณครู
    // ==========================================
    if (teacherSystemUrl) {
      // ต่อท้ายพารามิเตอร์คะแนนใน URL (เช่น ?score=...)
      const separator = teacherSystemUrl.includes('?') ? '&' : '?';
      const finalSubmissionUrl = `${teacherSystemUrl}${separator}room=${encodeURIComponent(state.quiz.studentInfo.room)}&no=${encodeURIComponent(state.quiz.studentInfo.no)}&name=${encodeURIComponent(state.quiz.studentInfo.name)}&score=${finalScore}`;
      
      // เรียกใช้ API ฟรีของ QRServer เพื่อสร้างภาพ QR Code แบบเรียลไทม์
      const qrApiUrl = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(finalSubmissionUrl)}`;
      
      qrCodeImageContainer.innerHTML = `
        <img src="${qrApiUrl}" alt="QR Code สำหรับส่งคะแนน" style="max-width: 100%; height: auto;" />
      `;
      qrCodeSection.classList.remove('hide');
    } else {
      qrCodeSection.classList.add('hide');
    }

    // กรอกค่าลิงก์ปัจจุบันในฟอร์มคุณครู
    inputTeacherUrl.value = teacherSystemUrl;
  }

  btnStartQuiz.addEventListener('click', startQuiz);
  btnRestartQuiz.addEventListener('click', () => {
    playSound('click');
    resetQuiz();
    startQuiz();
  });

  // ผูกการทำงานปุ่มเปิด/ปิด ตั้งค่าคุณครู
  btnToggleTeacherConfig.addEventListener('click', () => {
    playSound('click');
    teacherConfigForm.classList.toggle('hide');
  });

  // ผูกการทำงานปุ่มบันทึกตั้งค่าคุณครู
  btnSaveTeacherConfig.addEventListener('click', () => {
    playSound('click');
    const newUrl = inputTeacherUrl.value.trim();
    teacherSystemUrl = newUrl;
    localStorage.setItem('banana_teacher_url', newUrl);
    alert("บันทึกลิงก์ระบบส่งคะแนนเรียบร้อยแล้วจ้า! \nระบบจะสร้าง QR Code อัตโนมัติให้นักเรียนสแกนส่งคะแนน");
    
    // อัปเดตการแสดงผลในหน้าจอทันทีถ้าเปิดหน้าผลควิซอยู่
    if (quizScreenResult.classList.contains('active')) {
      showQuizResults();
    }
  });

  // Google Apps Script source code template for teachers
  const appsScriptCodeString = `function doGet(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var name = e.parameter.name || "ไม่ระบุชื่อ";
  var no = e.parameter.no || "-";
  var room = e.parameter.room || "-";
  var score = e.parameter.score || "0";
  var timestamp = new Date();
  
  // จัดเรียงข้อมูล: วันที่-เวลา, ห้องเรียน, เลขที่, ชื่อ-นามสกุล, คะแนน
  sheet.appendRow([timestamp, room, no, name, score + " / 5"]);
  
  var html = \`
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>บันทึกคะแนนสำเร็จ</title>
      <link href="https://fonts.googleapis.com/css2?family=Mitr:wght@400;500;600&family=Sarabun:wght@400;500;700&display=swap" rel="stylesheet">
      <style>
        body {
          font-family: 'Sarabun', 'Mitr', sans-serif;
          background: linear-gradient(135deg, #e8f5e9 0%, #c8e6c9 100%);
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 100vh;
          margin: 0;
          color: #2e7d32;
        }
        .container {
          background: white;
          padding: 30px;
          border-radius: 20px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.1);
          text-align: center;
          max-width: 400px;
          width: 90%;
          border-top: 8px solid #2ecc71;
        }
        .success-icon {
          font-size: 50px;
          color: #2ecc71;
          margin-bottom: 15px;
        }
        h2 {
          font-family: 'Mitr', sans-serif;
          margin-top: 0;
          color: #1b5e20;
        }
        .student-details {
          background-color: #f1f8e9;
          padding: 15px;
          border-radius: 12px;
          text-align: left;
          margin: 20px 0;
          font-size: 0.95rem;
          color: #33691e;
        }
        .student-details p {
          margin: 6px 0;
        }
        .score-box {
          font-size: 3rem;
          font-weight: bold;
          color: #ffb300;
          margin: 15px 0;
          text-shadow: 1px 1px 2px rgba(0,0,0,0.05);
        }
        .footer-note {
          font-size: 0.8rem;
          color: #757575;
          margin-top: 20px;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="success-icon">🎉</div>
        <h2>บันทึกคะแนนเรียบร้อยแล้ว!</h2>
        <p>ระบบบันทึกคะแนนของนักเรียนเข้าระบบเก็บคะแนนเรียบร้อยแล้วจ้า</p>
        
        <div class="student-details">
          <p><strong>ห้องเรียน:</strong> \\\${room}</p>
          <p><strong>เลขที่:</strong> \\\${no}</p>
          <p><strong>ชื่อ-นามสกุล:</strong> \\\${name}</p>
        </div>
        
        <div class="score-box">\\\${score} / 5</div>
        <p>คะแนนที่ได้จากแบบทดสอบการปลูกกล้วย</p>
        
        <div class="footer-note">คุณครูสามารถปิดหน้าต่างนี้ได้เลยจ้า</div>
      </div>
    </body>
    </html>
  \`;
  
  return HtmlService.createHtmlOutput(html).setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}`;

  // แสดงโค้ดสคริปต์ Apps Script ในหน้าต่างของคุณครู
  const codePre = document.getElementById('apps-script-code');
  if (codePre) {
    codePre.textContent = appsScriptCodeString;
  }

  // ผูกปุ่มคัดลอกสคริปต์
  const btnCopyScript = document.getElementById('btn-copy-script');
  if (btnCopyScript) {
    btnCopyScript.addEventListener('click', () => {
      playSound('click');
      navigator.clipboard.writeText(appsScriptCodeString).then(() => {
        btnCopyScript.innerHTML = '<i class="fa-solid fa-check-double"></i> คัดลอกสำเร็จ! ✔️';
        btnCopyScript.style.borderColor = '#2ecc71';
        btnCopyScript.style.color = '#27ae60';
        setTimeout(() => {
          btnCopyScript.innerHTML = '<i class="fa-regular fa-copy"></i> คัดลอกโค้ดสคริปต์';
          btnCopyScript.style.borderColor = 'var(--primary-green)';
          btnCopyScript.style.color = 'var(--primary-green-dark)';
        }, 3000);
      }).catch(err => {
        console.error('Failed to copy text: ', err);
        alert('ไม่สามารถคัดลอกโค้ดได้โดยอัตโนมัติ กรุณาลากคลุมและคัดลอกด้วยตนเองนะจ๊ะ');
      });
    });
  }

  // ==========================================================================
  // 7. Initial App Startup Call
  // ==========================================================================
  // Initialize growth simulator drawing
  resetSimulator();

});
