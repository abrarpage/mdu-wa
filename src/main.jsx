import React, { useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { toBlob } from 'html-to-image';
import { ArrowDownToLine, ArrowUpRight, Check, ChevronRight, Image, Info, LoaderCircle, MessageSquare, RotateCcw, ShieldCheck, Sparkles } from 'lucide-react';
import { EXAMPLE_NUMBERS, parseNumbers, formatNumbers, validateNumbers } from './message';
import triProfile from './assets/tri-profile.png';
import './style.css';

function MessageImage({ numbers, username, quota, imageRef }) {
  return <div ref={imageRef} className="message-image" aria-label="Gambar pesan yang akan diunduh">
    <div className="message-bubble">
      <div>Hi {username} cek di nomor {formatNumbers(numbers)} untuk pembelian {quota} sudah masuk ya. Silahkan Kakak bisa cek lagi kuotanya melalui:</div>
      <div>1. SMS dengan format INFO(spasi)KUOTA kirim ke 234</div>
      <div>2. Aplikasi Bima+</div>
      <div>3. USSD *888*8#</div>
      <div>4. Triya (Asisten Virtual Tri Indonesia)</div>
      <div>Sapa Triya di whatsapp 08999800123 atau channel lainnya, dan ketik “akun” untuk mengakses informasi nomor Tri. Semoga infonya membantu. Yuk, bantu isi survei kepuasan pelanggan melalui link <strong>bit.ly/3IDSocmedSurvey</strong> ini ya 😊.</div>
      <div className="survey">Survei</div>
    </div>
    <div className="tri-avatar" aria-hidden="true">
      <img className="tri-logo h-full w-full object-cover" src={triProfile} alt="" />
    </div>
  </div>;
}
function App() {
  const [input, setInput] = useState(EXAMPLE_NUMBERS);
  const [username, setUsername] = useState('Kak Leo');
  const [quota, setQuota] = useState('kuota 1.5GB 14 Hari');
  const [exporting, setExporting] = useState(false);
  const [status, setStatus] = useState('');
  const imageRef = useRef(null);
  const numbers = parseNumbers(input);
  const error = validateNumbers(numbers);
  async function download() {
    if (error || exporting) return;
    setExporting(true); setStatus('');
    try {
      await document.fonts.ready;
      const blob = await toBlob(imageRef.current, { pixelRatio: 3, cacheBust: true });
      if (!blob) throw new Error('PNG tidak dapat dibuat.');
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url; a.download = `pesan-tri-${numbers.length}-nomor.png`;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 10000);
      setStatus('Gambar PNG berhasil dibuat. Periksa unduhanmu.');
    } catch {
      setStatus('Gambar belum berhasil diunduh. Silakan coba lagi.');
    } finally { setExporting(false); }
  }
  return <div className="min-h-screen text-slate-800">
    <header className="border-b border-[#e3e9e4] bg-white/90">
      <div className="mx-auto flex h-20 max-w-[1200px] items-center justify-between px-5 sm:px-10">
        <a href="./" className="flex items-center gap-3 no-underline text-inherit" aria-label="Tri Wa Generator beranda"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#27684c] text-white"><MessageSquare size={22} strokeWidth={1.8}/></span><span className="brand text-[18px] font-semibold tracking-tight sm:text-[21px]">Tri Wa Generator</span></a>
        <span className="hidden items-center gap-2 rounded-full bg-[#f0f6f1] px-3 py-1.5 text-xs font-medium text-[#55725e] sm:flex"><span className="h-1.5 w-1.5 rounded-full bg-[#5a9b6f]"/> Ruang kecil untuk pesanmu</span>
      </div>
    </header>
    <main className="mx-auto max-w-[1200px] px-5 pb-10 pt-10 sm:px-10 sm:pt-14">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
        <div><div className="mb-3 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[.17em] text-[#5c8268]"><Sparkles size={14}/> Message image generator</div><h1 className="brand text-3xl font-semibold leading-tight tracking-[-.035em] sm:text-[38px]">Nomor baru. Pesan siap.</h1><p className="mt-3 text-sm leading-relaxed text-[#7b857e] sm:text-[15px]">Ubah nomor, username, dan kuota, lalu simpan sebagai gambar.</p></div>
        <div className="mb-1 flex items-center gap-1.5 text-xs text-[#8a948c]"><span>Workspace</span><ChevronRight size={13}/><span className="text-[#3e5848]">Pesan Tri</span></div>
      </div>
      <div className="grid gap-6 lg:grid-cols-[1fr_1.08fr]">
        <section className="overflow-hidden rounded-2xl border border-[#e1e7e2] bg-white shadow-[0_3px_12px_#253e2903]">
          <div className="flex items-center gap-3 border-b border-[#edf0ed] px-6 py-5 sm:px-7"><span className="step">1</span><h2 className="text-sm font-semibold">Atur isi pesan</h2></div>
          <div className="p-6 sm:p-7">
            <div className="mb-6 grid gap-4">
              <div>
                <label htmlFor="username" className="mb-2.5 block text-[13px] font-semibold">Username</label>
                <input id="username" type="text" value={username} onChange={e => {setUsername(e.target.value);setStatus('');}} className="block w-full rounded-xl border border-[#dce4de] bg-[#fcfdfc] px-4 py-3 text-sm text-[#3b4d40] outline-none transition focus:border-[#6f9e7f] focus:ring-4 focus:ring-[#ebf3ed]"/>
              </div>
              <div>
                <label htmlFor="quota" className="mb-2.5 block text-[13px] font-semibold">Kuota</label>
                <input id="quota" type="text" value={quota} onChange={e => {setQuota(e.target.value);setStatus('');}} className="block w-full rounded-xl border border-[#dce4de] bg-[#fcfdfc] px-4 py-3 text-sm text-[#3b4d40] outline-none transition focus:border-[#6f9e7f] focus:ring-4 focus:ring-[#ebf3ed]"/>
              </div>
            </div>
            <div className="mb-2.5 flex items-center justify-between"><label htmlFor="numbers" className="text-[13px] font-semibold">Daftar nomor</label><span className={`rounded-md px-2 py-1 text-[11px] font-medium ${numbers.length > 10 ? 'bg-red-50 text-red-600' : 'bg-[#f2f5f2] text-[#7c887f]'}`}>{numbers.length} / 10 nomor</span></div>
            <textarea id="numbers" value={input} onChange={e => {setInput(e.target.value);setStatus('');}} spellCheck="false" aria-describedby="number-help number-error" aria-invalid={Boolean(error)} placeholder={'6281234567890\n6289876543210'} className={`number-input block h-[184px] w-full resize-y rounded-xl border bg-[#fcfdfc] px-4 py-3.5 font-mono text-[14px] leading-8 text-[#3b4d40] outline-none transition focus:border-[#6f9e7f] focus:ring-4 focus:ring-[#ebf3ed] ${error ? 'border-red-300' : 'border-[#dce4de]'}`}/>
            <p id="number-help" className="mt-3 flex items-start gap-2 text-xs leading-5 text-[#869087]"><Info size={14} className="mt-0.5 shrink-0"/>Pisahkan nomor dengan baris baru atau koma (,). Maksimal 10 nomor.</p>
            {error && <p id="number-error" role="alert" className="mt-2 text-xs leading-5 text-red-600">{error}</p>}
            <button onClick={() => {setInput(EXAMPLE_NUMBERS);setStatus('');}} className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-[#5f7c67] transition hover:text-[#245a3e]"><RotateCcw size={13}/> Gunakan nomor contoh</button>
            <div className="my-6 h-px bg-[#edf0ed]"/>
            <div className="flex items-start gap-3 rounded-xl bg-[#f4f7f3] p-4"><span className="mt-0.5 text-[#6a8b70]"><MessageSquare size={17}/></span><div><h3 className="text-xs font-semibold text-[#536b57]">Satu template, isi sesuai kebutuhan</h3><p className="mt-1.5 text-xs leading-[1.7] text-[#869183]">Username, kuota, dan nomor penerima mengikuti isianmu. Pratinjau dan hasil PNG diperbarui otomatis.</p></div></div>
          </div>
        </section>
        <section className="flex flex-col overflow-hidden rounded-2xl border border-[#e1e7e2] bg-white shadow-[0_3px_12px_#253e2903]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#edf0ed] px-5 py-4 sm:px-6">
            <div className="flex items-center gap-2"><span className="step">2</span><h2 className="text-sm font-semibold">Pratinjau gambar</h2></div>
            <div className="ml-auto flex items-center gap-3">
              <span className="flex items-center gap-1.5 whitespace-nowrap text-[10px] font-medium text-[#71917b]"><span className="h-1.5 w-1.5 rounded-full bg-[#79a787]"/> LIVE PREVIEW</span>
              <button onClick={download} disabled={Boolean(error) || exporting} className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl bg-[#28664a] px-3 text-xs font-medium text-white shadow-sm transition hover:bg-[#1d533a] active:translate-y-px disabled:cursor-not-allowed disabled:opacity-45">{exporting ? <LoaderCircle size={15} className="animate-spin"/> : <ArrowDownToLine size={15}/>} {exporting ? 'Menyiapkan…' : 'Unduh PNG'}</button>
            </div>
          </div>
          <div className="preview-stage flex min-h-[360px] flex-1 items-center justify-center p-7"><div className="preview-frame"><MessageImage numbers={numbers.slice(0,10)} username={username} quota={quota} imageRef={imageRef}/></div></div>
          <div className="flex items-center justify-between border-t border-[#edf0ed] px-6 py-3.5 text-[11px] text-[#909a91]"><span className="flex items-center gap-1.5"><Image size={13}/> PNG · Resolusi 3×</span><span>Latar sesuai contoh</span></div>
      <div role="status" aria-live="polite" className="border-t border-[#edf0ed] px-6 py-3 text-right text-xs text-[#497255]">{status && <span className="inline-flex items-center gap-1.5"><Check size={13}/>{status}</span>}</div>
        </section>
      </div>
      <div className="mt-6 flex flex-col-reverse items-stretch justify-between gap-5 rounded-2xl border border-[#e1e7e2] bg-white px-6 py-5 sm:flex-row sm:items-center sm:px-7">
        <div className="flex items-center gap-3"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#f1f6f1] text-[#708c75]"><ShieldCheck size={18}/></span><div><p className="text-xs font-medium text-[#526557]">Nomormu tetap di perangkatmu</p><p className="mt-1 text-[11px] text-[#939c94]">Gambar dibuat langsung di browser, tanpa unggah data.</p></div></div>

      </div>

      <footer className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#e1e7e2] pt-6 text-[11px] text-[#96a096]"><span>Dibuat sederhana. Untuk pesan yang siap dibagikan.</span><span className="flex items-center gap-1.5">Tri Wa Generator <ArrowUpRight size={12}/></span></footer>
    </main>
  </div>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);
