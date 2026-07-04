# แปลผลอ่านชิ้นเนื้อ → รหัส CanReg5 (ICD-O-3)

React + Vite + Tailwind (static SPA). ซ้ายวางผลพยาธิ ขวาเป็น dropdown รหัส CanReg5
(topography / morphology / behavior / grade / basis / laterality) พร้อมตรวจ
site–morphology validity แบบ PathCHART. ICD-O-3 เต็มชุด: 701 morphology, 385 topography.

**เวอร์ชันนี้ไม่ใช้ AI** — การเสนอรหัสทำด้วยตัวจับด้วยกฎ (rule-based) ทั้งหมดในฝั่ง
เบราว์เซอร์ จึงไม่ต้องมี API key หรือ backend ใด ๆ (ต่อ AI ทีหลังได้)

## รันในเครื่อง

ต้องมี Node.js 18+

```bash
npm install
npm run dev        # เปิด http://localhost:5173
```

หรือทดสอบแบบ production (เหมือนที่รันบน Railway):

```bash
npm run build
npm start          # เสิร์ฟ dist/ ที่ http://localhost:3000
```

## Deploy บน Railway

1. push โค้ดขึ้น GitHub repo
2. ที่ railway.app → New Project → Deploy from GitHub repo → เลือก repo นี้
3. Railway จะอ่าน `railway.json` เอง: build = `npm run build`, start = `npm start`
   (เสิร์ฟไฟล์ static ด้วย Express บนพอร์ต `PORT` ที่ Railway กำหนดให้)
4. เมื่อ deploy เสร็จ ไปที่ Settings → Networking → Generate Domain เพื่อได้ URL สาธารณะ

ไม่ต้องตั้ง environment variable ใด ๆ ในเวอร์ชันนี้

### ทางเลือกรวดเร็ว (Railway CLI)

```bash
npm i -g @railway/cli
railway login
railway init
railway up
```

## จะเพิ่ม AI ทีหลัง

โครงสร้างเผื่อไว้แล้ว: เพิ่ม endpoint `/api/analyze` ใน `server.js` ที่ถือ
`ANTHROPIC_API_KEY` (ตั้งเป็น Variable บน Railway) แล้วเรียก Anthropic ฝั่ง server —
ห้ามฝัง key ในเบราว์เซอร์ จากนั้นให้ปุ่มวิเคราะห์ลองเรียก `/api/analyze` ก่อน แล้ว
fallback มาที่ rule-based ถ้าล้มเหลว

## ข้อมูลอ้างอิง

- dictionary + ตาราง validity สกัดจาก SEER ICD-O-3 site-type recode
- ไฟล์ข้อมูลเต็ม: `icdo3-morphology.json`, `icdo3-topography.json`,
  `icdo3-site-morphology-validity.json`
