/* ==========================================================================
   Verified Lab Dataset — All 24 Pages of Lecture 1: X-Ray Film Worksheet
   ========================================================================== */

window.LAB_DATA = {
  meta: {
    course: 'RADIOLOGICAL TECHNOLOGY / LECTURE 1: X-RAY FILM',
    title: 'Radiographic Image Formation & Quantitative Image Quality',
    subtitleTh: 'ใบงานกลุ่ม: การสร้างภาพรังสีและการวิเคราะห์คุณภาพของภาพเชิงปริมาณ',
    date: '25 พ.ย. 2569',
    membersCount: '12–15 คน',
    duration: '180 นาที',
    totalScore: '100 คะแนน',
    presentationNote: 'นำเสนอ 10 นาทีต่อกลุ่ม แยกจากเวลาทำใบงาน',
    learningOutcomes:
      'คำนวณ Zeff, attenuation, transmission, HVL, subject contrast, OD, noise, SNR และ CNR; สร้างและแปลผลกราฟ H&D; เชื่อมโยงคุณภาพภาพกับปริมาณรังสี',
    instructions:
      'แสดงสมการ วิธีแทนค่า หน่วย และผลลัพธ์อย่างน้อย 2 ตำแหน่งตามความเหมาะสม กราฟต้องมีชื่อ แกน หน่วย และ legend ใช้เครื่องคิดเลขหรือ Excel ได้ ให้ทุกคนเข้าใจผลของทุกทีม ข้อมูลเป็นข้อมูลจำลอง ไม่ใช่ค่ากำหนดเทคนิคสำหรับผู้ป่วยจริง'
  },

  teams: [
    { id: 'A', topic: 'Interaction & attenuation', members: '3–4', accent: 'cyan', slide: 3 },
    { id: 'B', topic: 'Subject contrast', members: '3–4', accent: 'amber', slide: 8 },
    { id: 'C', topic: 'Film response & sensitometry', members: '3–4', accent: 'violet', slide: 10 },
    { id: 'D', topic: 'Noise, SNR & CNR', members: '3–4', accent: 'emerald', slide: 13 }
  ],

  timeline: [
    { min: '0–15', activity: 'Preparation' },
    { min: '15–75', activity: 'Calculation' },
    { min: '75–105', activity: 'Graph plotting' },
    { min: '105–115', activity: 'Break' },
    { min: '115–145', activity: 'Peer teaching' },
    { min: '145–170', activity: 'Integrated cases' },
    { min: '170–180', activity: 'Conclusion' }
  ],

  students: [
    { no: 1, id: '68208307005', name: 'นางสาวจิรนุช พลขันธ์', team: 'D' },
    { no: 2, id: '68208307006', name: 'นางสาวชนติกานต์ สมตระกูล', team: 'B' },
    { no: 3, id: '68208307008', name: 'นางสาวณัฏฐ์นรี กระแสสืบ', team: 'B' },
    { no: 4, id: '68208307020', name: 'นางสาวประภัสสร วงษ์กำภู', team: 'C' },
    { no: 5, id: '68208307022', name: 'นางสาวปวีณ์ธิดา สุขรัตน์', team: 'A' },
    { no: 6, id: '68208307024', name: 'นางสาวปิยะมาศ เนตฝาง', team: 'C' },
    { no: 7, id: '68208307029', name: 'นางสาวพิมพ์ทิชา รังสิมาพิธากรณ์', team: 'C' },
    { no: 8, id: '68208307030', name: 'นางสาวพิมพ์พันธุ์ กล่องทอง', team: 'A' },
    { no: 9, id: '68208307035', name: 'นางสาวภัทรวรินทร์ เกษมสุข', team: 'B' },
    { no: 10, id: '68208307037', name: 'นายภูมิภัทร สว่างเวียง', team: 'A' },
    { no: 11, id: '68208307038', name: 'นางสาวมัชญา สาขะยัง', team: 'D' },
    { no: 12, id: '68208307041', name: 'นางสาวลฎาภา ศรีสุนทร', team: 'A' },
    { no: 13, id: '68208307044', name: 'นายศรัณย์ อินทรีย์', team: 'B' },
    { no: 14, id: '68208307052', name: 'นางสาวอัจฉริยา ดนร่าหมาน', team: 'D' },
    { no: 15, id: '68208307055', name: 'นางสาวอุมาพร อาญาเมือง', team: 'C' }
  ],

  teamA: {
    elements: [
      { sym: 'H', z: 1 }, { sym: 'C', z: 6 },
      { sym: 'O', z: 8 }, { sym: 'Na', z: 11 },
      { sym: 'S', z: 16 }, { sym: 'Cl', z: 17 },
      { sym: 'Ca', z: 20 }, { sym: 'Br', z: 35 },
      { sym: 'Ag', z: 47 }, { sym: 'Ba', z: 56 }
    ],
    materialsZeff: [
      { index: 1, name: 'Water', formula: 'H₂O', totalElectrons: 10, zeff: 7.42, rank: 5 },
      { index: 2, name: 'Sodium chloride', formula: 'NaCl', totalElectrons: 28, zeff: 15.18, rank: 3 },
      { index: 3, name: 'Calcium carbonate', formula: 'CaCO₃', totalElectrons: 50, zeff: 15.08, rank: 4 },
      { index: 4, name: 'Silver bromide', formula: 'AgBr', totalElectrons: 82, zeff: 42.67, rank: 2 },
      { index: 5, name: 'Barium sulfate', formula: 'BaSO₄', totalElectrons: 104, zeff: 45.51, rank: 1 }
    ],
    workedExamples: [
      {
        title: '1. H₂O (Water)',
        ntotal: 'N_total = (2×1) + (1×8) = 10',
        fractions: 'f_H = 2×1/10 = 0.200 | f_O = 1×8/10 = 0.800',
        zeffCalc: 'Zeff = (0.2(1)^2.94 + 0.8(8)^2.94)^(1/2.94) = 7.42'
      },
      {
        title: '2. NaCl (Sodium chloride)',
        ntotal: 'N_total = (1×11) + (1×17) = 28',
        fractions: 'f_Na = 1×11/28 = 0.393 | f_Cl = 1×17/28 = 0.607',
        zeffCalc: 'Zeff = (0.393(11)^2.94 + 0.607(17)^2.94)^(1/2.94) = 15.18'
      }
    ],
    page4Discussion: [
      {
        tag: 'Physics Mechanism',
        title: 'Photoelectric Absorption',
        body: 'เกิดขึ้นเมื่อโฟตอนของรังสีเอกซ์ถ่ายเทพลังงานทั้งหมดให้แก่อะตอมและถูกดูดกลืนไป ทำให้อิเล็กตรอนหลุดออกจากอะตอม โดยโอกาสเกิด Photoelectric Absorption จะเพิ่มขึ้นในวัสดุที่มีเลขอะตอมสูง อันตรกิริยานี้ช่วยสร้างความแตกต่างของภาพระหว่างเนื้อเยื่อต่าง ๆ เช่น กระดูกและเนื้อเยื่ออ่อน'
      },
      {
        tag: 'Film Receptor',
        title: 'AgBr ใน Film Emulsion',
        body: 'AgBr เป็นสารประกอบในกลุ่ม Silver halide ซึ่งเกี่ยวข้องกับชั้น Emulsion ของฟิล์มเอกซเรย์ ซึ่งประกอบด้วยเจลาตินที่มีผลึก Silver halide ซึ่งไวต่อแสงและรังสี เมื่อได้รับแสงจาก Intensifying screen ผลึกเหล่านี้จะถูกกระตุ้นและเกิดกลุ่มอะตอมเงินขนาดเล็ก เรียกว่า Latent image centers ทำให้เกิดภาพแฝงที่ไม่สามารถมองเห็นได้ด้วยตาเปล่า ต้องเปลี่ยนเป็นภาพเอกซเรย์จึงจะมองเห็นได้ ผ่านกระบวนการ Development และ Fixation'
      },
      {
        tag: 'Contrast Agent',
        title: 'BaSO₄ ใน Positive Contrast Media',
        body: 'BaSO₄ ใช้เป็นสารทึบรังสีชนิด Positive contrast medium ในการตรวจทางรังสีวินิจฉัย โดยแบเรียมช่วยเพิ่มการลดทอนรังสีเอกซ์และเพิ่มความทึบรังสีของอวัยวะที่ต้องการตรวจ ทำให้มองเห็นอวัยวะได้ชัดเจนขึ้นบนภาพเอกซเรย์ และช่วยเพิ่มความแตกต่างระหว่างโครงสร้างที่ต้องการตรวจกับเนื้อเยื่อโดยรอบ'
      }
    ],
    attenuationTable: [
      { x: 0, iFat: 1000, iSoft: 1000, iBone: 1000, tFat: 100, tSoft: 100, tBone: 100 },
      { x: 1, iFat: 860.7, iSoft: 818.7, iBone: 606.5, tFat: 86.07, tSoft: 81.87, tBone: 60.65 },
      { x: 2, iFat: 740.8, iSoft: 670.3, iBone: 367.9, tFat: 74.08, tSoft: 67.03, tBone: 36.79 },
      { x: 3, iFat: 637.6, iSoft: 548.8, iBone: 223.1, tFat: 63.76, tSoft: 54.88, tBone: 22.31 },
      { x: 4, iFat: 548.8, iSoft: 449.3, iBone: 135.3, tFat: 54.88, tSoft: 44.93, tBone: 13.53 },
      { x: 5, iFat: 472.4, iSoft: 367.9, iBone: 82.1, tFat: 47.24, tSoft: 36.79, tBone: 8.21 },
      { x: 6, iFat: 406.6, iSoft: 301.2, iBone: 49.8, tFat: 40.66, tSoft: 30.12, tBone: 4.98 },
      { x: 8, iFat: 301.2, iSoft: 201.9, iBone: 18.3, tFat: 30.12, tSoft: 20.19, tBone: 1.83 },
      { x: 10, iFat: 223.1, iSoft: 135.3, iBone: 6.7, tFat: 22.31, tSoft: 13.53, tBone: 0.67 }
    ],
    linearizationTable: [
      { x: 0, lnFat: 0, lnSoft: 0, lnBone: 0 },
      { x: 1, lnFat: -0.15, lnSoft: -0.20, lnBone: -0.50 },
      { x: 2, lnFat: -0.30, lnSoft: -0.40, lnBone: -1.00 },
      { x: 3, lnFat: -0.45, lnSoft: -0.60, lnBone: -1.50 },
      { x: 4, lnFat: -0.60, lnSoft: -0.80, lnBone: -2.00 },
      { x: 5, lnFat: -0.75, lnSoft: -1.00, lnBone: -2.50 },
      { x: 6, lnFat: -0.90, lnSoft: -1.20, lnBone: -3.00 },
      { x: 7, lnFat: -1.05, lnSoft: -1.40, lnBone: -3.50 },
      { x: 8, lnFat: -1.20, lnSoft: -1.60, lnBone: -4.00 },
      { x: 9, lnFat: -1.35, lnSoft: -1.80, lnBone: -4.50 },
      { x: 10, lnFat: -1.50, lnSoft: -2.00, lnBone: -5.00 }
    ],
    muComparison: [
      { material: 'Fat', slope: '-0.15', givenMu: '0.15', estimatedMu: '0.15', r2: '1.00' },
      { material: 'Soft tissue', slope: '-0.20', givenMu: '0.20', estimatedMu: '0.20', r2: '1.00' },
      { material: 'Bone', slope: '-0.50', givenMu: '0.50', estimatedMu: '0.50', r2: '1.00' }
    ],
    hvlTable: [
      { material: 'Fat', mu: 0.15, calcHvl: 4.62, graphHvl: 4.62 },
      { material: 'Soft tissue', mu: 0.20, calcHvl: 3.47, graphHvl: 3.47 },
      { material: 'Bone', mu: 0.50, calcHvl: 1.39, graphHvl: 1.39 }
    ],
    multipleHvls: [
      { n: 0, intensity: 1000, transmission: 100 },
      { n: 1, intensity: 500, transmission: 50 },
      { n: 2, intensity: 250, transmission: 25 },
      { n: 3, intensity: 125, transmission: 12.5 },
      { n: 4, intensity: 62.5, transmission: 6.25 },
      { n: 5, intensity: 31.25, transmission: 3.12 }
    ],
    a3CriticalThinking: [
      {
        q: 'μ สูงสัมพันธ์กับ HVL อย่างไร?',
        a: 'μ สูงขึ้นทำให้ HVL ลดลง เพราะ HVL = ln(2)/μ กล่าวคือ วัสดุที่ดูดกลืน/ลดทอนรังสีได้มากจะต้องใช้ความหนาน้อยลงเพื่อลดความเข้มรังสีลงครึ่งหนึ่ง เช่น Bone (μ = 0.50) มี HVL เพียง 1.39 cm ขณะที่ Fat (μ = 0.15) มี HVL 4.62 cm'
      },
      {
        q: 'เหตุใด attenuation curve เป็น exponential และเมื่อใช้ ln จึงเป็นเส้นตรง?',
        a: 'เพราะแต่ละชั้นความหนาเท่ากันจะลดความเข้มรังสีด้วยสัดส่วนเท่าเดิม จึงได้ I = I₀e^(−μx) ซึ่งเป็น exponential decay เมื่อนำ ln ทั้งสองข้าง จะได้ ln(I/I₀) = −μx ซึ่งเป็นสมการเส้นตรงในรูป y = mx + b'
      },
      {
        q: 'Filtration ส่งผลต่อ HVL และ beam quality อย่างไร?',
        a: 'Filtration ดูดกลืนโฟตอนพลังงานต่ำออกไป ทำให้ลำรังสีมีพลังงานเฉลี่ยสูงขึ้น (beam quality เพิ่มขึ้น) และ HVL มักเพิ่มขึ้น เพราะโฟตอนที่เหลือมีความสามารถในการทะลุผ่านมากขึ้น'
      },
      {
        q: 'HVL ของลำรังสีหลายพลังงานคงที่ทุกชั้นหรือไม่?',
        a: 'ไม่คงที่ เพราะลำรังสีหลายพลังงานมีโฟตอนพลังงานต่ำถูกลดทอนมากกว่าโฟตอนพลังงานสูง เมื่อผ่านวัสดุไปมากขึ้น สัดส่วนโฟตอนพลังงานสูงจะเพิ่มขึ้น (beam hardening) ทำให้ HVL ของชั้นต่อไปมักมากขึ้น'
      }
    ]
  },

  teamB: {
    materials5cm: [
      { material: 'Air', mu: 0.001, intensity: 995.01 },
      { material: 'Fat', mu: 0.15, intensity: 472.37 },
      { material: 'Soft tissue', mu: 0.20, intensity: 367.88 },
      { material: 'Bone', mu: 0.50, intensity: 82.08 }
    ],
    pairs: [
      { pair: 'Air–Soft tissue', diff: 627.13, contrast: 63.03, rank: 3 },
      { pair: 'Fat–Soft tissue', diff: 104.49, contrast: 22.12, rank: 4 },
      { pair: 'Soft tissue–Bone', diff: 285.79, contrast: 77.69, rank: 2 },
      { pair: 'Air–Bone', diff: 912.93, contrast: 91.75, rank: 1 }
    ],
    kvpEffect: [
      { kvp: 50, soft: 400, bone: 80, contrast: 80 },
      { kvp: 60, soft: 500, bone: 150, contrast: 70 },
      { kvp: 70, soft: 600, bone: 240, contrast: 60 },
      { kvp: 80, soft: 700, bone: 350, contrast: 50 },
      { kvp: 90, soft: 800, bone: 480, contrast: 40 },
      { kvp: 100, soft: 900, bone: 630, contrast: 30 }
    ],
    scatterTable: [
      { scatter: 0, softTotal: 600, boneTotal: 200, contrast: 66.7, exact: 66.67 },
      { scatter: 100, softTotal: 700, boneTotal: 300, contrast: 57.7, exact: 57.14 },
      { scatter: 200, softTotal: 800, boneTotal: 400, contrast: 50.0, exact: 50.00 },
      { scatter: 300, softTotal: 900, boneTotal: 500, contrast: 44.4, exact: 44.44 },
      { scatter: 400, softTotal: 1000, boneTotal: 600, contrast: 40.0, exact: 40.00 },
      { scatter: 600, softTotal: 1200, boneTotal: 800, contrast: 33.3, exact: 33.33 }
    ],
    criticalThinking1: [
      {
        q: '1. เหตุใด kVp สูงขึ้นจึงมักลด Subject contrast?',
        a: 'การเปลี่ยนแปลงสัดส่วนอันตรกิริยาของรังสี: เมื่อเพิ่มค่า kVp พลังงานเฉลี่ยของโฟตอนรังสีเอกซ์จะสูงขึ้น ทำให้สัดส่วนการเกิด Photoelectric effect ลดลงอย่างรวดเร็ว ในขณะที่สัดส่วนการเกิด Compton scattering ซึ่งขึ้นกับความหนาแน่นอิเล็กตรอนมากกว่าเลขอะตอม กลายเป็นอันตรกิริยาหลัก'
      },
      {
        q: '2. เปรียบเทียบ kVp ของ Chest และ Extremity radiography',
        a: '• Chest Radiography ใช้ kVp สูง ประมาณ 100–125 kVp เพื่อให้ได้ Low contrast เนื่องจากทรวงอกประกอบด้วยโครงสร้างที่มีความหนาแน่นต่างกันมาก การใช้ kVp สูงช่วยให้ลำรังสีทะลุผ่านกระดูกซี่โครงและบริเวณหลังหัวใจได้ ทำให้มองเห็นรายละเอียดของเนื้อปอดและเส้นเลือดได้พร้อมกันโดยไม่เกิดภาพขาวโพลนหรือดำมืดจนเกินไป อีกทั้งยังช่วยลดปริมาณรังสีที่ผู้ป่วยได้รับ\n• Extremity Radiography ใช้ kVp ต่ำ ประมาณ 50–65 kVp เพื่อให้ได้ High contrast เนื่องจากอวัยวะส่วนปลายมีความหนาไม่มากและต้องการดูรายละเอียดความแตกต่างระหว่างโครงสร้างกับเนื้อเยื่ออ่อนรอบข้าง การใช้ kVp ต่ำจะส่งเสริมการเกิด Photoelectric effect ทำให้เห็นขอบเขตของกระดูกชัดเจนที่สุด'
      },
      {
        q: '3. เหตุใด Scatter จึงเพิ่มสัญญาณรวม (Total intensity) แต่กลับลด Subject contrast?',
        a: '• การเพิ่มสัญญาณรวม: รังสีกระเจิง (Scatter radiation) ที่หลุดรอดไปตกกระทบตัวรับภาพ (Image receptor) จะไปบวกเพิ่มให้กับความเข้มของรังสีปฐมภูมิ (Itotal = Iprimary + Iscatter) ทำให้ตัวรับภาพได้รับพลังงานรวมมากขึ้นและเกิดความดำพื้นหลัง (Fog) เพิ่มขึ้นทั่วทั้งภาพ\n• การลด Contrast: เนื่องจากรังสีกระเจิงกระจายตัวอย่างสม่ำเสมอทั่วบริเวณ ทำให้ค่าผลต่างสัมบูรณ์ของสัญญาณระหว่างสองบริเวณ |I₁ − I₂| ยังคงเท่าเดิม ในขณะที่ตัวหารซึ่งเป็นความเข้มสัญญาณรวมสูงสุด (Ihigh) มีค่าเพิ่มขึ้นเรื่อยๆ ตามปริมาณ Scatter เมื่อตัวเศษคงที่แต่ตัวหารเพิ่มขึ้น อัตราส่วนความเปรียบต่าง (Cs) จึงลดลงอย่างต่อเนื่อง ส่งผลให้ภาพดู มัว หรือ เทาแบน'
      }
    ],
    criticalThinking2: {
      q4: {
        title: '4. เปรียบเทียบการใช้ Collimation กับ Grid ในด้าน Contrast และ Patient Dose',
        collimation: {
          contrast: 'ช่วย เพิ่ม Contrast ได้อย่างมีประสิทธิภาพ เพราะการลดขนาดพื้นที่ฉายรังสี จะลดปริมาตรเนื้อเยื่อที่ถูกรังสี ทำให้เกิดการผลิต Scatter radiation ตั้งแต่ต้นทางน้อยลง',
          dose: 'ช่วย ลดปริมาณรังสีที่ผู้ป่วยได้รับ (Patient dose) เนื่องจากเนื้อเยื่อส่วนที่ไม่เกี่ยวข้องไม่ถูกรังสี และไม่จำเป็นต้องเพิ่มค่าเทคนิค (mAs) เพื่อชดเชย'
        },
        grid: {
          contrast: 'ช่วย เพิ่ม Contrast ได้สูงมาก โดยการดูดซับรังสีกระเจิงที่เดินทางมาในแนวเฉียงก่อนที่จะตกกระทบตัวรับภาพ',
          dose: 'ทำให้ ปริมาณรังสีที่ผู้ป่วยได้รับเพิ่มขึ้นอย่างมีนัยสำคัญ เนื่องจากตัว Grid เองก็ดูดซับรังสีปฐมภูมิบางส่วนออกไปด้วย ทำให้ผู้ปฏิบัติงานจำเป็นต้องเพิ่มค่า mAs เพื่อชดเชยให้ภาพมีความดำหรือสัญญาณที่เพียงพอ'
        }
      },
      q5: {
        title: '5. Subject contrast ที่สูงเพียงอย่างเดียว สามารถรับประกันคุณภาพของภาพรังสี (Image quality) ได้หรือไม่? เพราะเหตุใด?',
        summary: 'ไม่สามารถรับประกันได้ เพราะ Subject contrast เป็นเพียงความแตกต่างของความเข้มรังสีที่ทะลุผ่านอวัยวะก่อนตกกระทบตัวรับภาพเท่านั้น คุณภาพของภาพรังสีที่สมบูรณ์ยังต้องอาศัยปัจจัยอื่นร่วมด้วย ได้แก่',
        pillars: [
          {
            no: '1',
            name: 'สัญญาณรบกวน (Noise & CNR)',
            desc: 'หากใช้ปริมาณรังสี (mAs) ต่ำเกินไป ภาพจะมีจุดรบกวนสูง ทำให้แยกแยะขอบเขตของรอยโรคขนาดเล็กหรือรอยโรคที่มีความต่างต่ำได้ยาก (ค่า CNR ต่ำ) แม้ว่า Subject contrast จะสูงก็ตาม'
          },
          {
            no: '2',
            name: 'ความคมชัดเชิงพื้นที่ (Spatial Resolution)',
            desc: 'หากมีปัจจัยที่ทำให้ภาพเบลอ เช่น การขยับของผู้ป่วย (Motion), ขนาด Focal spot ที่ใหญ่เกินไป หรือระยะทาง (SID/OID) ที่ไม่เหมาะสม รายละเอียดของภาพก็จะสูญเสียไป'
          },
          {
            no: '3',
            name: 'คุณสมบัติของตัวรับภาพ (Receptor Exposure)',
            desc: 'หากตั้งค่า Exposure ไม่เหมาะสม ภาพที่ได้ก็จะมืดหรือสว่างเกินไปจนไม่เห็นรายละเอียด'
          }
        ]
      }
    }
  },

  teamC: {
    odRegions: [
      { region: 'A', l0: 1000, lt: 800, od: 0.097 },
      { region: 'B', l0: 1000, lt: 500, od: 0.301 },
      { region: 'C', l0: 1000, lt: 250, od: 0.602 },
      { region: 'D', l0: 1000, lt: 100, od: 1.000 },
      { region: 'E', l0: 1000, lt: 50, od: 1.301 },
      { region: 'F', l0: 1000, lt: 10, od: 2.000 },
      { region: 'G', l0: 1000, lt: 1, od: 3.000 }
    ],
    odLightCurve: [
      { od: 0, pct: 100 },
      { od: 0.25, pct: 56.23 },
      { od: 0.5, pct: 31.62 },
      { od: 0.75, pct: 17.78 },
      { od: 1, pct: 10 },
      { od: 1.5, pct: 3.16 },
      { od: 2, pct: 1 },
      { od: 2.5, pct: 0.316 },
      { od: 3, pct: 0.1 }
    ],
    deltaOdRules: [
      'OD เพิ่ม 0.3 → แสงเหลือประมาณ 50.12% (ลดลงครึ่งหนึ่ง)',
      'OD เพิ่ม 1.0 → แสงเหลือประมาณ 10% (ลดลง 10 เท่า)',
      'OD เพิ่ม 2.0 → แสงเหลือประมาณ 1% (ลดลง 100 เท่า)'
    ],
    hdCurve: [
      { erel: 0.1, logE: -1.00, filmA: 0.20, filmB: 0.20 },
      { erel: 0.2, logE: -0.70, filmA: 0.22, filmB: 0.30 },
      { erel: 0.4, logE: -0.40, filmA: 0.30, filmB: 0.50 },
      { erel: 0.8, logE: -0.10, filmA: 0.65, filmB: 0.85 },
      { erel: 1.6, logE: 0.20, filmA: 1.40, filmB: 1.30 },
      { erel: 3.2, logE: 0.51, filmA: 2.15, filmB: 1.75 },
      { erel: 6.4, logE: 0.81, filmA: 2.85, filmB: 2.20 },
      { erel: 12.8, logE: 1.11, filmA: 3.10, filmB: 2.60 },
      { erel: 25.6, logE: 1.41, filmA: 3.20, filmB: 2.90 },
      { erel: 51.2, logE: 1.71, filmA: 3.20, filmB: 3.10 }
    ],
    hdRegions: [
      { id: 'base', label: 'Base + Fog', rangeA: 'OD = 0.20', rangeB: 'OD = 0.20', minX: -1.00, maxX: -0.70, desc: 'ความดำพื้นฐานของแผ่นฟิล์มและชั้นอิมัลชันแม้ไม่ได้รับรังสี (0.20)' },
      { id: 'toe', label: 'Toe Region', rangeA: '-1.00 ถึง -0.40', rangeB: '-1.00 ถึง -0.40', minX: -1.00, maxX: -0.40, desc: 'ช่วงความชันต่ำ (Underexposure) การเพิ่ม exposure ทำให้ OD เพิ่มขึ้นเพียงเล็กน้อย' },
      { id: 'straight', label: 'Straight-line Region', rangeA: '-0.40 ถึง 0.81', rangeB: '-0.40 ถึง 1.11', minX: -0.40, maxX: 1.11, desc: 'ช่วงที่ OD แปรผันเป็นเส้นตรงกับ log E ใช้คำนวณ Gradient (γ) และให้ contrast ดีที่สุด' },
      { id: 'shoulder', label: 'Shoulder Region', rangeA: '0.81 ถึง 1.71', rangeB: '1.11 ถึง 1.71', minX: 0.81, maxX: 1.71, desc: 'ช่วงอิ่มตัว (Overexposure) ความชันลดลงจนเกือบคงที่ที่ Max OD = 3.20' }
    ],
    c3Params: [
      { param: 'Base + Fog', a: '0.20', b: '0.20' },
      { param: 'Maximum observed OD', a: '3.20', b: '3.20' },
      { param: 'Gradient γ', a: '2.49', b: '1.50' },
      { param: 'Log E at OD 1.20', a: '0.12', b: '0.14' },
      { param: 'Relative E at OD 1.20', a: '1.33', b: '1.37' },
      { param: 'Log E at OD 0.50', a: '-0.23', b: '-0.40' },
      { param: 'Log E at OD 2.50', a: '0.66', b: '1.03' },
      { param: 'Log exposure latitude', a: '0.88', b: '1.43' },
      { param: 'Relative speed SA/SB', a: '1.03', b: '1.00 (Ref)' }
    ],
    c3CriticalThinking: [
      {
        q: 'ฟิล์มใดมี contrast สูงกว่า?',
        a: 'Film A เพราะมีค่า Gradient γ = 2.49 สูงกว่า Film B ที่มีค่า Gradient γ = 1.50 และความชันของช่วงเส้นตรงในกราฟ H&D ชันมากกว่า'
      },
      {
        q: 'ฟิล์มใดมี speed สูงกว่า?',
        a: 'Film A สูงกว่าเล็กน้อย (Relative speed SA/SB = 1.03) เนื่องจากใช้ปริมาณรังสี Film A (E = 1.33) น้อยกว่า Film B (E = 1.37) เล็กน้อยในการสร้างความดำที่ OD = 1.20'
      },
      {
        q: 'ฟิล์มใดมี latitude กว้างกว่า?',
        a: 'Film B เพราะมีค่า Log exposure latitude เท่ากับ 1.43 ซึ่งกว้างกว่า Film A = 0.88 หมายความว่า Film B รองรับช่วงปริมาณรังสีได้กว้างกว่า โดยที่ภาพยังไม่ดำมืดหรือขาวสว่างเกินไป'
      },
      {
        q: 'Exposure เพิ่มสองเท่า OD เพิ่มสองเท่าหรือไม่?',
        a: 'ไม่เสมอไป หากเพิ่มปริมาณรังสีจนเลยจุด Shoulder ของกราฟไปแล้ว ความดำ (OD) จะคงที่และไม่เพิ่มขึ้นอีก หรือหากได้รับรังสีมากเกินขีดจำกัดอาจเกิดปรากฏการณ์ Solarization ที่ทำให้ความดำลดลงได้'
      },
      {
        q: 'เหตุใด toe และ shoulder แสดงความแตกต่างของ exposure ได้ไม่ดี?',
        a: 'เพราะทั้งสองบริเวณนี้มีความชันของกราฟต่ำมากเกือบเป็นเส้นแนวนอน ทำให้แม้ Exposure จะเปลี่ยนแปลงไปมาก แต่ค่า OD บนฟิล์มแทบไม่เปลี่ยนแปลง ส่งผลให้ภาพบริเวณนั้นมี Contrast ต่ำมากจนแยกความแตกต่างของโครงสร้างได้ยาก'
      },
      {
        q: 'Chest radiography ควรพิจารณาฟิล์มที่มีคุณสมบัติอย่างไร?',
        a: 'ควรเลือกฟิล์มที่มี Latitude กว้าง (Low/Medium contrast) เช่นลักษณะของ Film B เนื่องจากการถ่ายภาพรังสีทรวงอกมีอวัยวะที่มีความหนาแน่นต่างกันมากในภาพเดียว เช่น เนื้อปอดที่มีอากาศ กับกระดูกสันหลังและหัวใจ การใช้ฟิล์มที่มี Latitude กว้างจะช่วยให้เห็นรายละเอียดได้ครบถ้วนทั้งในส่วนปอดและหลังเงาหัวใจโดยไม่ดำหรือขาวเกินไป'
      }
    ]
  },

  teamD: {
    d1Quantum: [
      { mas: 1, n: 100, absNoise: 10.00, relNoise: 10.00, snr: 10.00 },
      { mas: 2, n: 200, absNoise: 14.14, relNoise: 7.07, snr: 14.14 },
      { mas: 4, n: 400, absNoise: 20.00, relNoise: 5.00, snr: 20.00 },
      { mas: 8, n: 800, absNoise: 28.28, relNoise: 3.54, snr: 28.28 },
      { mas: 16, n: 1600, absNoise: 40.00, relNoise: 2.50, snr: 40.00 },
      { mas: 32, n: 3200, absNoise: 56.57, relNoise: 1.77, snr: 56.57 },
      { mas: 64, n: 6400, absNoise: 80.00, relNoise: 1.25, snr: 80.00 }
    ],
    d1Problem: [
      { target: '10%', mas: '5', relDose: '1' },
      { target: '7.07%', mas: '10.003', relDose: '2.0006' },
      { target: '5%', mas: '20', relDose: '4' },
      { target: '2.5%', mas: '80', relDose: '16' }
    ],
    rois: [
      {
        name: 'ROI A (3×3)',
        pixels: [90, 100, 110, 100, 100, 90, 110, 100, 100],
        mean: 100, variance: 50, sd: 7.071, relNoise: 7.071, snr: 14.142
      },
      {
        name: 'ROI B (3×3)',
        pixels: [80, 100, 120, 100, 100, 80, 120, 100, 100],
        mean: 100, variance: 200, sd: 14.142, relNoise: 14.142, snr: 7.071
      },
      {
        name: 'ROI C (3×3)',
        pixels: [60, 100, 140, 100, 100, 60, 140, 100, 100],
        mean: 100, variance: 800, sd: 28.284, relNoise: 28.284, snr: 3.536
      }
    ],
    d3Images: [
      { id: 'A', obj: 150, bg: 100, sd: 5, noise: 5, snr: 30, cnr: 10 },
      { id: 'B', obj: 150, bg: 100, sd: 10, noise: 10, snr: 15, cnr: 5 },
      { id: 'C', obj: 150, bg: 100, sd: 25, noise: 25, snr: 6, cnr: 2 },
      { id: 'D', obj: 120, bg: 100, sd: 5, noise: 5, snr: 24, cnr: 4 },
      { id: 'E', obj: 110, bg: 100, sd: 10, noise: 10, snr: 11, cnr: 1 },
      { id: 'F', obj: 200, bg: 100, sd: 20, noise: 20, snr: 10, cnr: 5 }
    ],
    d3CriticalThinking: [
      {
        q: 'SNR เท่ากันแต่ CNR ต่างกันได้หรือไม่?',
        a: 'ได้ เพราะ SNR และ CNR ใช้ค่าคำนวณต่างกัน SNR พิจารณาความสัมพันธ์ระหว่าง Object mean กับ Noise ส่วน CNR พิจารณาความแตกต่างระหว่าง Object mean และ Background mean เมื่อเทียบกับ Noise'
      },
      {
        q: 'CNR สำคัญต่อ low-contrast lesion อย่างไร?',
        a: 'CNR มีความสำคัญต่อการตรวจพบรอยโรคที่มีความแตกต่างของความเข้มภาพกับเนื้อเยื่อรอบข้างน้อย เช่น low-contrast lesion หาก CNR สูงจะช่วยให้รอยโรคแตกต่างจาก Background ได้ชัดเจน แต่หาก CNR ต่ำรอยโรคจะกลืนไปกับ Background ทำให้ตรวจพบรอยโรคได้ยาก'
      },
      {
        q: 'เหตุใดไม่ควรเพิ่ม mAs ให้สูงที่สุด?',
        a: 'การเพิ่ม mAs ทำให้จำนวนโฟตอนรังสีเอกซ์เพิ่มขึ้น ส่งผลให้ Noise ลดลงและอาจช่วยเพิ่ม SNR และ CNR แต่ถ้าเพิ่ม mAs มากเกินไปจะทำให้ผู้ป่วยได้รับปริมาณรังสีสูงขึ้นโดยไม่จำเป็น'
      }
    ]
  },

  partE: {
    case1Rows: [
      { param: 'Representative Zeff', fat: '6.3', soft: '7.4', bone: '13.8' },
      { param: 'μ (cm⁻¹)', fat: '0.15', soft: '0.2', bone: '0.5' },
      { param: 'Thickness (cm)', fat: '5', soft: '5', bone: '5' },
      { param: 'Transmitted intensity (I)', fat: '472.37', soft: '367.88', bone: '82.08' },
      { param: 'Transmission (%)', fat: '47.24%', soft: '36.79%', bone: '8.21%' },
      { param: 'HVL (cm)', fat: '4.62', soft: '3.47', bone: '1.39' },
      { param: 'Relative exposure (Erel = I/100)', fat: '4.724', soft: '3.679', bone: '0.821' },
      { param: 'Log relative exposure', fat: '0.674', soft: '0.566', bone: '-0.086' },
      { param: 'Film A OD', fat: '2.48', soft: '2.25', bone: '0.67' },
      { param: 'Film B OD', fat: '1.96', soft: '1.82', bone: '0.86' }
    ],
    case1Pairs: [
      { pair: 'Fat–Soft tissue', cs: '22.12%', dOdA: '0.23', dOdB: '0.14' },
      { pair: 'Soft tissue–Bone', cs: '77.69%', dOdA: '1.58', dOdB: '0.96' }
    ],
    case1Chain: [
      {
        step: '01 · Attenuation (μ & x)',
        text: 'เริ่มต้นจาก attenuation หรือการลดทอนความเข้มรังสีของเนื้อเยื่อแต่ละชนิดตามสมการ I = I₀e^(−μx) เนื้อเยื่อที่มีค่า μ สูง เช่น กระดูก (μ = 0.50) จะดูดกลืนและกระเจิงรังสีได้มาก ทำให้ปริมาณรังสีที่ทะลุผ่านมีค่าน้อย'
      },
      {
        step: '02 · Subject Contrast',
        text: 'เนื้อเยื่อที่มีค่า μ ต่ำ เช่น ไขมัน (μ = 0.15) จะลดทอนรังสีได้น้อย ทำให้มีปริมาณ exposure ผ่านไปถึงฟิล์มได้มากกว่า ความแตกต่างของปริมาณรังสีที่ทะลุผ่านเนื้อเยื่อต่างชนิดกันนี้เองที่ก่อให้เกิดความต่างของสัญญาณรังสีตั้งต้น (Subject contrast)'
      },
      {
        step: '03 · Chemical Film Response',
        text: 'เมื่อรังสีตกกระทบบนแผ่นฟิล์ม ปริมาณ exposure จะกระตุ้นผลึกซิลเวอร์ฮาไลด์ในชั้นอิมัลชันให้เกิดการเปลี่ยนแปลงทางเคมี และเมื่อผ่านกระบวนการล้างฟิล์มจะกลายเป็นเม็ดเงินโลหะสีดำ ส่งผลให้เกิดระดับความดำบนฟิล์มหรือ Optical Density (OD)'
      },
      {
        step: '04 · H&D Characteristic Curve',
        text: 'บริเวณที่ได้รับ exposure สูงจะมีค่า OD สูง (สีดำเข้ม) ขณะที่ exposure ต่ำจะมีค่า OD ต่ำ (สว่าง/จางกว่า) โดยการเพิ่มขึ้นของ OD เมื่อเทียบกับ log exposure เป็นไปตามกราฟ H&D ที่ตอบสนองดีและเป็นเส้นตรงใน Straight-line region แต่ตอบสนองน้อยในช่วง Toe และ Shoulder'
      },
      {
        step: '05 · Film Contrast (ΔOD)',
        text: 'ความแตกต่างของค่า OD ระหว่างเนื้อเยื่อสองชนิดที่อยู่ติดกัน ΔOD = |OD₁ − OD₂| ปรากฏเป็น Film contrast ซึ่งเป็นผลลัพธ์ร่วมกันระหว่างความต่างของ exposure กับความชันของกราฟฟิล์ม (γ) หากใช้ฟิล์มที่ชันสูง (Film A) ความต่างของ exposure เพียงเล็กน้อยจะถูกขยายให้เป็น ΔOD ที่สูงขึ้น'
      }
    ],
    case2Protocols: [
      { p: 'P1', mas: 2.5, obj: 120, bg: 100, sd: 20, relDose: 0.5, noise: 20, snr: 5, cnr: 1, fom: 2 },
      { p: 'P2', mas: 5, obj: 120, bg: 100, sd: 14.14, relDose: 1, noise: 14.14, snr: 7.07, cnr: 1.41, fom: 2 },
      { p: 'P3', mas: 10, obj: 120, bg: 100, sd: 10, relDose: 2, noise: 10, snr: 10, cnr: 2, fom: 2 },
      { p: 'P4', mas: 20, obj: 120, bg: 100, sd: 7.07, relDose: 4, noise: 7.07, snr: 14.14, cnr: 2.83, fom: 2, winner: true },
      { p: 'P5', mas: 40, obj: 120, bg: 100, sd: 5, relDose: 8, noise: 5, snr: 20, cnr: 4, fom: 2 }
    ],
    case2Answer:
      'เลือก Protocol P4 (20 mAs) เพราะเป็น dose ต่ำที่สุดที่ผ่านเกณฑ์สมมติ CNR ≥ 2.5 (ได้ CNR = 2.83) เมื่อเปรียบเทียบ 20 กับ 40 mAs: dose เพิ่มขึ้น 100% แต่ CNR เพิ่มขึ้นเพียง ~41.3% (√2 − 1) โดยแนวโน้มของ FOM คงที่ (= 2) แสดงว่าการเพิ่ม dose ไม่ได้ช่วยเพิ่มประสิทธิภาพเชิงคุณภาพเทียบกับปริมาณรังสี ในผู้ป่วยจริงมีข้อจำกัดเรื่องสัญญาณรบกวนและสิ่งกีดขวาง อาจทำให้ไม่เป็นไปตามทฤษฎี'
  },

  synthesis: {
    conceptNodes: [
      {
        num: '01',
        title: 'Material Properties',
        th: 'คุณสมบัติของวัสดุ',
        sub: 'Zeff, Elemental composition, Density',
        eq: 'Zeff = (Σ fi Zi^2.94)^(1/2.94) | fi = ni Zi / Σ nj Zj',
        detail: 'เลขอะตอมประสิทธิผลและความหนาแน่นเป็นจุดตั้งต้นของความสามารถในการดูดกลืนรังสี (เช่น BaSO₄ Zeff = 45.51 vs Water 7.42)'
      },
      {
        num: '02',
        title: 'Interaction',
        th: 'ปฏิสัมพันธ์ของรังสีกับสสาร',
        sub: 'Photoelectric effect, Compton scattering',
        eq: 'Photon absorption & scattering',
        detail: 'Photoelectric สร้าง Contrast ระหว่างเนื้อเยื่อ (ขึ้นกับ Z³) ส่วน Compton ก่อให้เกิด Scatter radiation ที่ทำให้ภาพมัว'
      },
      {
        num: '03',
        title: 'Attenuation',
        th: 'การลดทอนรังสี',
        sub: 'μ • Transmission • HVL',
        eq: 'I = I₀e^(−μx) | %T = 100 I/I₀ | μ = ln(I₀/I)/x',
        detail: 'ความเข้มรังสีลดลงแบบ exponential ตามสัมประสิทธิ์การลดทอนเชิงเส้น (μ) และความหนา (x) ของแต่ละเนื้อเยื่อ'
      },
      {
        num: '04',
        title: 'Remnant Radiation',
        th: 'รังสีที่เหลือหลังผ่านวัตถุ',
        sub: 'Transmitted primary radiation • Scattered radiation • Radiation reaching the image receptor',
        eq: 'Itotal = Iprimary + Iscatter',
        detail: 'รังสีที่ทะลุผ่านผู้ป่วยไปถึงตัวรับภาพ ประกอบด้วย Transmitted primary radiation, Scattered radiation และ Radiation reaching the image receptor'
      },
      {
        num: '05',
        title: 'Film Response',
        th: 'การตอบสนองของฟิล์ม',
        sub: 'OD • H&D curve • Gradient',
        eq: 'OD = log₁₀(L₀/Lt) | γ = ΔOD / Δlog E',
        detail: 'ฟิล์มแปลง exposure เป็นระดับความดำ (OD) ผ่านกราฟ H&D โดยความชัน γ เป็นตัวขยาย Subject contrast เป็น Film contrast'
      },
      {
        num: '06',
        title: 'Image Statistics',
        th: 'ค่าสถิติของภาพ',
        sub: 'Mean, SD, SNR, Noise, CNR',
        eq: 'SNR = Mean/SD | CNR = |Mean_o − Mean_b| / SD_b',
        detail: 'ประเมินความผันผวนของสัญญาณโฟตอน (σN = √N) และความสามารถในการแยกรอยโรคออกจากพื้นหลังเทียบกับ Noise'
      },
      {
        num: '07',
        title: 'Image Quality',
        th: 'คุณภาพของภาพรังสี',
        sub: 'Contrast • Noise • Scatter',
        eq: 'Cs = 100 |I₁ − I₂| / I_high',
        detail: 'คุณภาพภาพที่สมบูรณ์เกิดจากสมดุลของ Subject/Film Contrast, ปริมาณ Noise ต่ำ และ Spatial resolution ที่เหมาะสม'
      },
      {
        num: '08',
        title: 'Dose Optimization',
        th: 'การปรับปริมาณรังสีให้เหมาะสม',
        sub: 'mAs • Relative dose • FOM • ALARA',
        eq: 'FOM = CNR² / Relative dose',
        detail: 'เลือกโปรโตคอลที่ใช้ปริมาณรังสีต่ำสุดแต่ยังได้คุณภาพเพียงพอต่อการวินิจฉัย (เช่น P4 ที่ 20 mAs, CNR ≥ 2.5)'
      }
    ],

    conclusion: {
      objective:
        'เพื่อศึกษาหลักการสร้างภาพทางรังสีเอกซ์ ตั้งแต่คุณสมบัติของวัสดุ การลดทอนและการส่งผ่านรังสี ความแตกต่างของ Subject contrast การตอบสนองของฟิล์ม ตลอดจนปัจจัยที่ส่งผลต่อคุณภาพภาพรังสี ได้แก่ Scatter Radiation และ Image Noise รวมถึงการประเมินคุณภาพร่วมกับปริมาณรังสีที่ผู้ป่วยได้รับ',
      keyResults: [
        {
          id: 'A',
          title: 'A. X-ray Attenuation',
          body: 'วัสดุแต่ละชนิดมีคุณสมบัติในการลดทอนรังสีแตกต่างกัน โดยขึ้นอยู่กับองค์ประกอบ เลขอะตอมประสิทธิผล ความหนาแน่น และพลังงานรังสี เมื่อความหนาของวัสดุเพิ่มขึ้น ความเข้มรังสีที่ส่งผ่านจะลดลง และค่า HVL มีความสัมพันธ์ผกผันกับค่า Linear Attenuation Coefficient (μ)'
        },
        {
          id: 'B',
          title: 'B. Material Intensity & Subject Contrast',
          body: 'ความเข้มรังสีที่ผ่านวัสดุแตกต่างกัน ส่งผลต่อความแตกต่างของสัญญาณระหว่างวัสดุ โดย Air มี Transmitted Intensity สูงที่สุด ขณะที่ Bone ต่ำที่สุด คู่ Air–Bone มี Contrast สูงที่สุด ส่วน Fat–Soft tissue ต่ำที่สุด'
        },
        {
          id: 'C–E',
          title: 'Effect of kVp on Contrast & Optimization',
          body: 'เมื่อ kVp เพิ่มขึ้น ค่า Contrast มีแนวโน้มลดลง ตามข้อมูลการทดลองพิจารณา CNR ร่วมกับปริมาณรังสี โดย FOM เป็นตัวชี้วัดที่ช่วยเปรียบเทียบประสิทธิภาพของ Protocol ภายใต้เกณฑ์การทดลองที่กำหนด'
        }
      ],
      discussion:
        'จากผลการทดลองพบว่า คุณสมบัติของวัสดุและการลดทอนรังสีมีความสัมพันธ์โดยตรงกับปริมาณรังสีที่ผ่านไปยังตัวรับภาพ และเป็นพื้นฐานของการเกิด Subject Contrast ขณะที่ Scatter Radiation ทำให้เกิดสัญญาณรบกวนและลดความแตกต่างของ Contrast ส่วนการตอบสนองของฟิล์มและปริมาณ Noise มีผลต่อความสามารถในการแสดงรายละเอียดของภาพ ดังนั้นคุณภาพภาพรังสีจึงไม่ได้ขึ้นอยู่กับปัจจัยใดปัจจัยหนึ่ง แต่เกิดจากความสัมพันธ์ของหลายองค์ประกอบร่วมกัน',
      clinicalApps: [
        { param: 'kVp', role: 'ควบคุมพลังงานและความสามารถในการทะลุผ่านของรังสี รวมถึงมีผลต่อ Subject Contrast' },
        { param: 'mAs', role: 'ควบคุมปริมาณโฟตอนที่สร้างขึ้น ส่งผลต่อ Noise และ Patient Dose' },
        { param: 'Collimation & Grid', role: 'ช่วยลด Scatter Radiation และปรับปรุง Contrast ของภาพ' },
        { param: 'Dose Optimization', role: 'เลือกเทคนิคการถ่ายภาพให้ได้คุณภาพเหมาะสมกับการวินิจฉัย โดยหลีกเลี่ยงการได้รับรังสีเกินความจำเป็น' }
      ],
      finalTakeaway:
        'จากการทดลองทั้งหมด กลุ่มสรุปได้ว่าการสร้างภาพทางรังสีเอกซ์เป็นกระบวนการที่เกี่ยวข้องกับคุณสมบัติของวัสดุ การลดทอนรังสี การเกิด Contrast และการตอบสนองของตัวรับภาพ โดยมี Scatter Radiation และ Noise เป็นปัจจัยสำคัญที่ส่งผลต่อคุณภาพของภาพ ดังนั้นนักรังสีเทคนิคจำเป็นต้องมีความเข้าใจในหลักการทางฟิสิกส์และสามารถวิเคราะห์ผลของปัจจัยต่าง ๆ เพื่อนำไปประยุกต์ใช้ในการเลือกเทคนิคการถ่ายภาพอย่างเหมาะสม ให้ได้ภาพที่มีคุณภาพเพียงพอต่อการวินิจฉัย ควบคู่กับการคำนึงถึงความปลอดภัยและปริมาณรังสีที่ผู้ป่วยได้รับ'
    },

    checklist: [
      'Calculation sheets A–D',
      'All assigned graphs',
      'Integrated cases 1–2',
      'Concept map',
      'Group conclusion (1 page)',
      'Member contribution record'
    ],

    schedule: [
      { presenter: 'Team A', topic: 'Attenuation, transmission, HVL', time: '2 min' },
      { presenter: 'Team B', topic: 'Contrast and scatter', time: '2 min' },
      { presenter: 'Team C', topic: 'OD and H&D curve', time: '2 min' },
      { presenter: 'Team D', topic: 'Noise, SNR, CNR', time: '2 min' },
      { presenter: 'Representative', topic: 'Optimization and conclusion', time: '2 min' }
    ],

    rubric: [
      { criteria: 'Team A', pts: 15, type: 'Group' },
      { criteria: 'Team B', pts: 10, type: 'Group' },
      { criteria: 'Team C', pts: 15, type: 'Group' },
      { criteria: 'Team D', pts: 15, type: 'Group' },
      { criteria: 'Integrated cases', pts: 15, type: 'Group' },
      { criteria: 'Concept map and presentation', pts: 10, type: 'Group' },
      { criteria: 'Individual knowledge (2 questions)', pts: 10, type: 'Individual' },
      { criteria: 'Individual contribution', pts: 10, type: 'Individual' }
    ],

    formulas: [
      { cat: 'attenuation', name: 'Effective atomic number', eq: 'Zeff = (Σ fi Zi^2.94)^(1/2.94)' },
      { cat: 'attenuation', name: 'Electron fraction', eq: 'fi = ni Zi / Σ nj Zj' },
      { cat: 'attenuation', name: 'Attenuation', eq: 'I = I₀ exp(−μx)' },
      { cat: 'attenuation', name: 'Linear attenuation coefficient', eq: 'μ = ln(I₀/I)/x' },
      { cat: 'attenuation', name: 'Transmission', eq: '%T = 100 I/I₀' },
      { cat: 'attenuation', name: 'Linearization', eq: 'ln(I/I₀) = −μx' },
      { cat: 'attenuation', name: 'HVL', eq: 'HVL = ln(2)/μ' },
      { cat: 'attenuation', name: 'Multiple HVLs', eq: 'I = I₀ (0.5)^n' },
      { cat: 'contrast', name: 'Subject contrast', eq: 'Cs = 100 |I₁ − I₂| / Ihigh' },
      { cat: 'film', name: 'Optical density', eq: 'OD = log₁₀(L₀/Lt)' },
      { cat: 'film', name: 'Light transmission', eq: '%Tlight = 100 × 10^(−OD)' },
      { cat: 'film', name: 'Film gradient', eq: 'γ = ΔOD / Δlog E' },
      { cat: 'film', name: 'Relative film speed', eq: 'SA/SB = EB / EA' },
      { cat: 'film', name: 'Log exposure latitude', eq: 'L = log Emax − log Emin' },
      { cat: 'stats', name: 'Mean', eq: 'Mean = Σxi / n' },
      { cat: 'stats', name: 'Sample SD', eq: 'SD = √[Σ(xi − mean)² / (n − 1)]' },
      { cat: 'stats', name: 'Absolute quantum noise', eq: 'σ = √N' },
      { cat: 'stats', name: 'Relative quantum noise', eq: '%Noise = 100 / √N' },
      { cat: 'stats', name: 'Relative ROI noise', eq: '%Noise = 100 SD / mean' },
      { cat: 'stats', name: 'SNR', eq: 'Mean / SD' },
      { cat: 'stats', name: 'Quantum-limited SNR', eq: '√N' },
      { cat: 'optimization', name: 'CNR', eq: '|Object mean − BG mean| / BG SD' },
      { cat: 'optimization', name: 'FOM', eq: 'CNR² / relative dose' }
    ]
  }
};
