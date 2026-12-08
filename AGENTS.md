# กติกาสำหรับผู้ช่วย AI ที่ทำงานในโปรเจกต์นี้

เว็บนี้คือ **คู่มือบริการของหน่วยงาน** สร้างด้วย Next.js (App Router) + Tailwind CSS ส่งออกเป็นเว็บ static

## โครงสร้าง

- `content/site.json` ชื่อหน่วยงานและข้อมูลติดต่อ
- `content/services/*.md` หนึ่งไฟล์ต่อหนึ่งบริการ ชื่อไฟล์เป็นอังกฤษตัวเล็กคั่นด้วยขีดกลาง
- `content/faq.md` คำถามพบบ่อยทั่วไป หนึ่งคำถามต่อหนึ่งหัวข้อ `## `
- `src/` โค้ดของเว็บ **แก้เมื่อผู้ใช้ขอเปลี่ยนหน้าตาหรือการทำงานเท่านั้น**

## รูปแบบไฟล์บริการ

ส่วนหัวต้องมีครบ 7 ช่อง: `title`, `category`, `summary`, `time`, `contact`, `order`, `keywords` (คั่นคำค้นด้วยจุลภาค)
เนื้อหาต้องมีหัวข้อ 3 หัวข้อ ตามลำดับ: `## ขั้นตอน` (รายการเลข) · `## เอกสารที่ใช้` (ตาราง 3 คอลัมน์) · `## คำถามพบบ่อย` (คำถามเป็น `### `)

## ก่อนบอกว่าเสร็จ

1. รัน `npm run check` ต้องไม่พบปัญหา
2. รัน `npm run build` ต้องผ่าน
3. บอกผู้ใช้ว่าแก้ไฟล์ใดบ้าง และต้องเปิดหน้าใดเพื่อตรวจ

## ข้อห้าม

- ไม่ใส่ข้อมูลส่วนบุคคลจริง (ชื่อบุคคล เบอร์มือถือส่วนตัว เลขบัตร)
- ไม่เพิ่ม dependency โดยไม่ถามผู้ใช้
- Next.js รุ่นนี้ต่างจากรุ่นเก่า ถ้าจะแก้โค้ดใน `src/` ให้อ่านคู่มือใน `node_modules/next/dist/docs/` ก่อน

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
