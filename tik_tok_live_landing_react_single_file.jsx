import React, { useState } from 'react';

// TikTok Live Landing — single-file React component
// TailwindCSS utility classes are used (no imports required in this file).
// Uses shadcn/ui + lucide-react icons in the code comments (assumes they're available in the project).

export default function TikTokLiveLanding() {
  const [chat, setChat] = useState([
    { id: 1, user: 'Lan', text: 'Chào mọi người!', time: '10:02' },
    { id: 2, user: 'Minh', text: 'Bắt đầu chưa?', time: '10:03' },
  ]);
  const [message, setMessage] = useState('');

  function sendMessage(e) {
    e.preventDefault();
    if (!message.trim()) return;
    const next = { id: Date.now(), user: 'Bạn', text: message.trim(), time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) };
    setChat((c) => [...c, next]);
    setMessage('');
  }

  const upcoming = [
    { id: 1, title: 'Q&A Chủ nhật', date: 'Sun, Sep 28', time: '19:00' },
    { id: 2, title: 'Unbox & Review', date: 'Fri, Oct 3', time: '20:30' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50 p-6">
      <header className="max-w-6xl mx-auto flex items-center justify-between py-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-lg bg-black flex items-center justify-center text-white font-bold">tt</div>
          <div>
            <h1 className="text-2xl font-extrabold">TikTok Live Hub</h1>
            <p className="text-sm text-slate-600">Kênh tập trung — lịch phát, chat, và mẹo tăng tương tác</p>
          </div>
        </div>
        <nav className="flex items-center gap-3">
          <a className="px-4 py-2 rounded-md bg-black text-white text-sm" href="#watch">Xem Live</a>
          <a className="px-4 py-2 rounded-md border border-slate-200 text-sm" href="#schedule">Lịch</a>
          <a className="px-4 py-2 rounded-md border border-slate-200 text-sm" href="#tips">Mẹo</a>
        </nav>
      </header>

      <main className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Live player + info */}
        <section id="watch" className="lg:col-span-2 space-y-4">
          <div className="bg-white rounded-2xl shadow p-4">
            <div className="aspect-video rounded-xl overflow-hidden bg-black flex items-center justify-center">
              {/* Placeholder for TikTok Live embed — replace src with an actual embed URL or SDK integration */}
              <iframe
                title="TikTok Live Player"
                src="https://www.tiktok.com/embed/placeholder"
                className="w-full h-full"
                sandbox="allow-scripts allow-same-origin"
              />
              {/* If embedding is not available, show a friendly placeholder */}
            </div>

            <div className="mt-4 flex items-start justify-between">
              <div>
                <h2 className="text-xl font-semibold">Đang phát: Chủ đề hôm nay</h2>
                <p className="text-sm text-slate-600">Host: @ten_kênh • 4.2k xem</p>
              </div>

              <div className="flex items-center gap-2">
                <a href="#" className="px-4 py-2 rounded-md bg-[#25F4EE] text-black font-semibold">Theo dõi</a>
                <button className="px-3 py-2 rounded-md border text-sm">Chia sẻ</button>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow p-4">
            <h3 className="font-semibold mb-2">Mẹo nhanh để tăng tương tác</h3>
            <ul className="list-disc list-inside text-sm text-slate-700 space-y-1">
              <li>Khởi đầu ấn tượng — 30s đầu quyết định retention.</li>
              <li>Tương tác liên tục: trả lời tên người xem, dùng thăm dò ý kiến.</li>
              <li>Tạo CTA rõ ràng: follow, quà tặng, hoặc link shop.</li>
            </ul>
          </div>
        </section>

        {/* Right: Chat + Schedule */}
        <aside className="space-y-4">
          <div className="bg-white rounded-2xl shadow p-3 flex flex-col h-[480px]">
            <h4 className="font-semibold mb-2">Chat trực tiếp</h4>
            <div className="flex-1 overflow-y-auto p-2 space-y-2" style={{ scrollbarGutter: 'stable' }}>
              {chat.map((m) => (
                <div key={m.id} className={`rounded-lg p-2 ${m.user === 'Bạn' ? 'bg-slate-100 self-end' : 'bg-slate-50'}`}>
                  <div className="text-xs text-slate-500">{m.user} • {m.time}</div>
                  <div className="text-sm">{m.text}</div>
                </div>
              ))}
            </div>

            <form onSubmit={sendMessage} className="mt-3 flex gap-2">
              <input
                aria-label="Tin nhắn"
                className="flex-1 rounded-md border px-3 py-2 text-sm"
                placeholder="Gửi tin nhắn..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
              <button className="px-4 py-2 rounded-md bg-black text-white text-sm">Gửi</button>
            </form>
          </div>

          <div id="schedule" className="bg-white rounded-2xl shadow p-4">
            <h4 className="font-semibold mb-3">Lịch phát sắp tới</h4>
            <div className="space-y-3">
              {upcoming.map((s) => (
                <div key={s.id} className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">{s.title}</div>
                    <div className="text-xs text-slate-500">{s.date} • {s.time}</div>
                  </div>
                  <a href="#" className="text-sm px-3 py-1 border rounded-md">Nhắc tôi</a>
                </div>
              ))}
            </div>
          </div>

          <div id="tips" className="bg-white rounded-2xl shadow p-4">
            <h4 className="font-semibold mb-2">Công cụ & Tài nguyên</h4>
            <ul className="text-sm text-slate-700 list-disc list-inside">
              <li>SDK / Embed player (tùy region)</li>
              <li>Cập nhật Policy & Monetization</li>
              <li>Mẫu kịch bản livestream</li>
            </ul>
          </div>
        </aside>
      </main>

      <footer className="max-w-6xl mx-auto mt-8 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} TikTok Live Hub — Đây là mẫu demo. Thay thế embed và liên kết bằng tài khoản thật khi triển khai.
      </footer>
    </div>
  );
}
