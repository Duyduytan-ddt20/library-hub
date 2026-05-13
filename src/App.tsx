import { motion, AnimatePresence } from "motion/react";
import { 
  Search, 
  BookOpen, 
  Mic2, 
  Users, 
  Map as MapIcon, 
  GraduationCap, 
  ChevronRight, 
  Play, 
  Pause,
  ArrowRight,
  UserCircle,
  Menu,
  X,
  Heart,
  MessageSquare,
  Download,
  CheckCircle2,
  Bell
} from "lucide-react";
import { useState, useEffect, useMemo } from "react";

// --- Mock Data ---

const EBOOKS_DATA = [
  { id: 1, title: "Giải thuật & Lập trình", author: "Lê Minh Hoàng", category: "Lập trình", university: "ĐH Bách Khoa", color: "from-emerald-600 to-green-800", rating: 4.8, description: "Tài liệu kinh điển về thuật toán và lập trình dành cho sinh viên CNTT." },
  { id: 2, title: "Kinh tế học vĩ mô", author: "Gregory Mankiw", category: "Kinh tế học", university: "ĐH Kinh tế", color: "from-teal-600 to-emerald-900", rating: 4.5, description: "Giáo trình nhập môn kinh tế học phổ biến nhất thế giới." },
  { id: 3, title: "Tư duy thiết kế", author: "Don Norman", category: "Công nghệ", university: "ĐH Quốc gia", color: "from-lime-500 to-green-700", rating: 4.9, description: "Nghiên cứu về sự tương tác giữa con người và công nghệ." },
  { id: 4, title: "Vật lý đại cương", author: "Đặng Quang Khang", category: "Khoa học", university: "ĐH Bách Khoa", color: "from-green-600 to-teal-800", rating: 4.2, description: "Toàn tập vật lý đại cương dành cho khối ngành kỹ thuật." },
  { id: 5, title: "Marketing căn bản", author: "Philip Kotler", category: "Kinh tế học", university: "ĐH Ngoại thương", color: "from-emerald-500 to-green-600", rating: 4.7, description: "Những khái niệm mấu chốt về marketing hiện đại." },
  { id: 6, title: "Python for Data Science", author: "Wes McKinney", category: "Công nghệ", university: "UET", color: "from-teal-900 to-[#064e3b]", rating: 4.6, description: "Hướng dẫn sử dụng Python trong phân tích dữ liệu." },
];

const FORUM_POSTS = [
  { id: 1, title: "Cách tổng hợp 200 trang giáo trình thành 1 Mindmap", author: "Minh Anh", likes: 142, tags: ["Học tập", "Mindmap"], school: "ĐH Ngoại thương", content: "Mình vừa hoàn thành mindmap cho môn Kinh tế chính trị, mọi người tham khảo nhé!" },
  { id: 2, title: "Review sách 'Kỹ nghệ quản lý thời gian'", author: "Đức Thịnh", likes: 89, tags: ["Phát triển bản thân"], school: "ĐH Bách Khoa", content: "Quyển sách này đã thay đổi hoàn toàn cách mình sắp xếp lịch học." },
  { id: 3, title: "Tìm bạn cùng học môn Kinh tế Lượng", author: "Hoàng Long", likes: 56, tags: ["Kết nối"], school: "ĐH Kinh tế", content: "Môn này khó quá, có ai muốn lập nhóm học chung tại thư viện tầng 3 không?" },
];

// --- Components ---

const Notification = ({ message, visible }: { message: string, visible: boolean }) => (
  <AnimatePresence>
    {visible && (
      <motion.div 
        initial={{ opacity: 0, y: 50, x: "-50%" }}
        animate={{ opacity: 1, y: 0, x: "-50%" }}
        exit={{ opacity: 0, y: 50, x: "-50%" }}
        className="fixed bottom-10 left-1/2 z-[100] bg-emerald-600 text-white px-6 py-3 rounded-full shadow-2xl flex items-center gap-2 font-medium"
      >
        <CheckCircle2 className="w-5 h-5" />
        {message}
      </motion.div>
    )}
  </AnimatePresence>
);

const BookModal = ({ book, onClose }: { book: any, onClose: () => void }) => (
  <motion.div 
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="fixed inset-0 z-[60] flex items-center justify-center p-6 bg-emerald-950/40 backdrop-blur-sm"
    onClick={onClose}
  >
    <motion.div 
      initial={{ scale: 0.9, y: 20 }}
      animate={{ scale: 1, y: 0 }}
      className="bg-white rounded-3xl p-8 max-w-2xl w-full shadow-2xl relative overflow-hidden"
      onClick={e => e.stopPropagation()}
    >
      <button onClick={onClose} className="absolute top-6 right-6 p-2 hover:bg-emerald-50 rounded-full transition-colors text-emerald-900">
        <X className="w-6 h-6" />
      </button>

      <div className="flex flex-col md:flex-row gap-8">
        <div className={`w-full md:w-1/3 aspect-[3/4] rounded-2xl bg-gradient-to-br ${book.color} shadow-xl flex items-center justify-center p-6 px-4`}>
          <p className="text-white font-bold text-center leading-tight">{book.title}</p>
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-[10px] uppercase font-black tracking-widest text-emerald-600 bg-emerald-50 px-2 py-1 rounded">{book.category}</span>
            <span className="text-xs text-emerald-800/60 font-medium">⭐ {book.rating}</span>
          </div>
          <h2 className="text-2xl font-display font-bold text-emerald-950 mb-2">{book.title}</h2>
          <p className="text-emerald-800 font-medium mb-4">Tác giả: {book.author}</p>
          <div className="bg-emerald-50 p-4 rounded-xl mb-6">
            <div className="flex items-center gap-2 text-emerald-700 text-sm mb-1 font-bold">
              <GraduationCap className="w-4 h-4" />
              Nguồn: {book.university}
            </div>
          </div>
          <p className="text-sm text-emerald-900/70 mb-8 leading-relaxed">{book.description}</p>
          <div className="flex gap-4">
            <button className="btn-primary flex-1">Đọc ngay</button>
            <button className="flex items-center justify-center p-3 rounded-xl border border-emerald-100 hover:bg-emerald-50 transition-colors text-emerald-900">
              <Download className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  </motion.div>
);

const Navbar = ({ user, onLogin }: { user: any, onLogin: () => void }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "bg-white/90 backdrop-blur-lg py-3 border-b border-emerald-100 shadow-sm" : "bg-transparent py-6"}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <motion.div 
            whileHover={{ rotate: 10 }}
            className="w-10 h-10 bg-gradient-to-br from-brand-primary to-brand-deep rounded-lg flex items-center justify-center shadow-lg"
          >
            <BookOpen className="text-white w-6 h-6" />
          </motion.div>
          <span className="font-display font-bold text-xl tracking-tighter uppercase sm:block hidden text-emerald-950">
            Uni-Library Hub
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          <a href="#library" className="hover:text-brand-primary transition-colors text-sm font-medium text-emerald-900/70 hover:opacity-100">Thư viện số</a>
          <a href="#podcast" className="hover:text-brand-primary transition-colors text-sm font-medium text-emerald-900/70 hover:opacity-100">Podcast</a>
          <a href="#community" className="hover:text-brand-primary transition-colors text-sm font-medium text-emerald-900/70 hover:opacity-100">Cộng đồng</a>
        </div>

        <div className="flex items-center gap-4">
          {user ? (
             <div className="flex items-center gap-3 bg-emerald-50 px-4 py-2 rounded-full border border-emerald-100">
                <div className="w-6 h-6 rounded-full bg-emerald-600 flex items-center justify-center text-[10px] text-white font-bold">{user.name[0]}</div>
                <span className="text-xs font-bold text-emerald-900 hidden sm:inline">{user.name}</span>
                <Bell className="w-4 h-4 text-emerald-600" />
             </div>
          ) : (
            <button 
              onClick={onLogin}
              className="btn-white flex items-center gap-2"
            >
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="hidden sm:inline">SSO Login (.edu.vn)</span>
              <span className="sm:hidden text-xs">Login</span>
            </button>
          )}
          <button 
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="text-emerald-950" /> : <Menu className="text-emerald-950" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white border-t border-emerald-50 flex flex-col p-6 gap-4 md:hidden shadow-xl"
          >
            <a href="#library" onClick={() => setMobileMenuOpen(false)} className="py-2 text-lg font-medium border-b border-emerald-50 text-emerald-900">Thư viện số</a>
            <a href="#podcast" onClick={() => setMobileMenuOpen(false)} className="py-2 text-lg font-medium border-b border-emerald-50 text-emerald-900">Podcast</a>
            <a href="#community" onClick={() => setMobileMenuOpen(false)} className="py-2 text-lg font-medium border-b border-emerald-50 text-emerald-900">Cộng đồng</a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedUni, setSelectedUni] = useState("Tất cả trường");
  const [user, setUser] = useState<any>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedBook, setSelectedBook] = useState<any>(null);
  const [notification, setNotification] = useState("");
  
  const universities = ["Tất cả trường", "ĐH Bách Khoa", "ĐH Kinh tế", "ĐH Ngoại thương", "ĐH Quốc gia"];

  const filteredBooks = useMemo(() => {
    return EBOOKS_DATA.filter(book => {
      const matchesSearch = book.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                           book.author.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesUni = selectedUni === "Tất cả trường" || book.university === selectedUni;
      return matchesSearch && matchesUni;
    });
  }, [searchTerm, selectedUni]);

  const showNotify = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(""), 3000);
  };

  const handleLogin = () => {
    // Simulated Login
    setTimeout(() => {
      setUser({ name: "Nguyễn Văn A", email: "anv.hcmut@hcmut.edu.vn", points: 100 });
      showNotify("Đăng nhập thành công qua SSO VNU-HCM!");
    }, 800);
  };

  const handleLike = (id: number) => {
    showNotify(`Bạn đã thích bài viết #${id}! Tặng 5 điểm cống hiến.`);
  };

  return (
    <div className="font-sans antialiased bg-white min-h-screen">
      <Navbar user={user} onLogin={handleLogin} />
      <Notification message={notification} visible={!!notification} />
      
      <AnimatePresence>
        {selectedBook && <BookModal book={selectedBook} onClose={() => setSelectedBook(null)} />}
      </AnimatePresence>

      <main>
        {/* Hero Section */}
        <section className="relative pt-32 pb-24 px-6 overflow-hidden min-h-[85vh] flex items-center bg-white">
          <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center w-full">
            
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className="md:col-span-8"
            >
              <div className="inline-block px-4 py-1 bg-emerald-100/50 rounded-full text-emerald-700 text-xs font-bold uppercase tracking-widest mb-6 border border-emerald-200">
                Phá bỏ rào cản tri thức
              </div>
              <h1 className="text-5xl md:text-[5.5rem] font-extrabold mb-8 leading-[1]">
                <span className="text-gradient">
                  Siêu thư viện số<br/>liên trường
                </span>
              </h1>
              
              <div className="glass-pill p-2 flex items-center gap-3 overflow-hidden max-w-2xl mb-12 border-emerald-100 shadow-xl bg-white">
                <div className="flex-1 flex items-center pl-4 gap-3">
                  <Search className="w-5 h-5 text-emerald-900/40" />
                  <input 
                    type="text" 
                    placeholder="Tìm giáo trình, podcast, mindmap..." 
                    className="bg-transparent border-none outline-none w-full text-emerald-950 placeholder-emerald-900/30 text-sm md:text-base py-3"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <div className="h-8 w-px bg-emerald-100 hidden sm:block"></div>
                <select 
                  className="bg-transparent text-sm font-medium outline-none pr-4 hidden sm:block cursor-pointer text-emerald-900"
                  value={selectedUni}
                  onChange={(e) => setSelectedUni(e.target.value)}
                >
                  {universities.map(uni => (
                    <option key={uni} className="bg-white text-emerald-950">{uni}</option>
                  ))}
                </select>
                <button className="btn-primary whitespace-nowrap">Tìm kiếm</button>
              </div>

              {/* Partners Row */}
              <div className="py-8">
                <p className="text-xs uppercase tracking-widest font-semibold opacity-40 mb-4">Đối tác chiến lược</p>
                <div className="flex flex-wrap gap-4">
                  {["VNU-HCM", "HUST", "NEU", "UEH"].map(uni => (
                    <div key={uni} className="h-10 px-4 bg-emerald-50 rounded flex items-center justify-center font-bold text-sm text-emerald-800 border border-emerald-100 shadow-sm">
                      {uni}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div 
               initial={{ opacity: 0, scale: 0.9 }}
               animate={{ opacity: 1, scale: 1 }}
               className="md:col-span-4 hidden md:block"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-emerald-200/40 blur-[100px] rounded-full animate-pulse" />
                <div className="gradient-card rounded-[2.5rem] p-10 transform rotate-3 relative z-10 shadow-2xl">
                   <div className="flex items-center gap-5 mb-8">
                      <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center">
                        <GraduationCap className="text-white w-8 h-8" />
                      </div>
                      <div>
                        <p className="font-bold text-2xl">12.4K+</p>
                        <p className="text-xs text-white/70 uppercase tracking-widest font-medium">Sinh viên mới</p>
                      </div>
                   </div>
                   <div className="space-y-4">
                      <div className="h-2.5 bg-white/30 rounded-full w-full" />
                      <div className="h-2.5 bg-white/30 rounded-full w-[85%]" />
                      <div className="h-2.5 bg-white/30 rounded-full w-[65%]" />
                   </div>
                   <div className="mt-10 flex -space-x-2">
                      {[1, 2, 3, 4].map(i => (
                        <div key={i} className="w-10 h-10 rounded-full border-2 border-emerald-600 bg-emerald-200" />
                      ))}
                      <div className="w-10 h-10 rounded-full bg-emerald-500 border-2 border-emerald-600 flex items-center justify-center text-[10px] font-bold">+12k</div>
                   </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Library Section */}
        <section id="library" className="py-12 px-6 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
            <div className="md:col-span-8">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold text-emerald-950">E-book <span className="text-emerald-600">Nổi bật</span></h3>
                <span className="text-xs text-emerald-600 uppercase font-bold cursor-pointer hover:underline">Tất cả ({filteredBooks.length})</span>
              </div>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                {filteredBooks.map((book) => (
                  <motion.div 
                    layout
                    key={book.id} 
                    whileHover={{ scale: 1.05 }} 
                    onClick={() => setSelectedBook(book)}
                    className="relative group cursor-pointer shadow-xl rounded-xl overflow-hidden border border-emerald-50"
                  >
                    <div className={`aspect-[3/4] bg-gradient-to-br ${book.color}`}>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-4">
                        <p className="text-[10px] font-bold text-emerald-400 uppercase tracking-tighter mb-1">{book.category}</p>
                        <p className="text-xs font-medium leading-tight text-white">{book.title}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
              {filteredBooks.length === 0 && (
                <div className="py-20 text-center text-emerald-900/40">
                  <BookOpen className="w-12 h-12 mx-auto mb-4 opacity-10" />
                  <p className="font-medium">Không tìm thấy tài liệu phù hợp</p>
                </div>
              )}
            </div>

            <div id="podcast" className="md:col-span-4 self-start">
               <div className="bg-gradient-to-br from-[#064e3b] to-emerald-900 backdrop-blur-md rounded-3xl p-6 shadow-xl text-white">
                <p className="text-[10px] uppercase font-bold text-emerald-300 mb-4 tracking-widest">Nghe sách cùng Gen Z</p>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center relative overflow-hidden group">
                     {isPlaying ? (
                       <Pause className="w-5 h-5 text-emerald-400 fill-current z-10 cursor-pointer" onClick={() => setIsPlaying(false)} />
                     ) : (
                       <Play className="w-5 h-5 text-emerald-400 fill-current z-10 cursor-pointer" onClick={() => setIsPlaying(true)} />
                     )}
                     <div className="absolute inset-0 bg-white/10 group-hover:bg-white/20 transition-colors" />
                  </div>
                  <div className="flex-1 overflow-hidden">
                    <p className="text-sm font-bold truncate">Tóm tắt sách trong 5 phút</p>
                    <p className="text-[10px] opacity-60 italic">Tập 42: Tư duy phản biện</p>
                  </div>
                </div>
                <div className="flex items-end gap-[2px] h-12 w-full px-2">
                  {[0.4, 0.7, 1.0, 0.8, 0.5, 0.3, 0.9, 1.0, 0.7, 0.4].map((h, i) => (
                    <motion.div 
                      key={i}
                      animate={isPlaying ? { height: [`${h*50}%`, `${h*100}%`, `${h*70}%`] } : { height: "20%" }}
                      transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.1 }}
                      className="flex-1 bg-emerald-400 rounded-full"
                    />
                  ))}
                </div>
                <button 
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="w-full mt-6 py-3 rounded-xl bg-white/10 text-xs font-bold hover:bg-white/20 transition-colors tracking-widest border border-white/10"
                >
                  {isPlaying ? "ĐANG PHÁT" : "NGHE NGAY"}
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Forum Section */}
        <section id="community" className="py-24 px-6 bg-emerald-50/50">
          <div className="max-w-7xl mx-auto">
            <div className="bg-white border border-emerald-100 rounded-[2.5rem] p-10 shadow-sm">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                <div className="flex items-center gap-4">
                  <h3 className="text-2xl font-display font-bold flex items-center gap-3 text-emerald-950">
                    <Users className="w-6 h-6 text-emerald-600" />
                    Forum <span className="text-emerald-600">Community</span>
                  </h3>
                  <div className="px-3 py-1 bg-emerald-100/50 text-emerald-700 rounded-full text-[10px] font-bold border border-emerald-200">+1,2k bài mới</div>
                </div>
                <button 
                  onClick={() => showNotify("Cảm ơn bạn! Mindmap của bạn đang được kiểm duyệt.")}
                  className="bg-emerald-600 text-white px-6 py-2.5 rounded-full transition-all font-bold hover:bg-emerald-700 shadow-lg shadow-emerald-100"
                >
                  Chia sẻ Mindmap nhận Point
                </button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {FORUM_POSTS.map((post) => (
                  <motion.div 
                    key={post.id}
                    whileHover={{ y: -5 }}
                    className="bg-emerald-50/30 border border-emerald-50 rounded-2xl p-6 flex flex-col cursor-pointer transition-colors hover:bg-white hover:shadow-xl hover:shadow-emerald-100/50"
                  >
                    <div className="flex justify-between items-center mb-4">
                      <div className="flex gap-2">
                        {post.tags.map(tag => (
                          <span key={tag} className="text-[9px] uppercase font-black bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full">{tag}</span>
                        ))}
                      </div>
                      <span className="text-[10px] font-bold text-emerald-800/40 uppercase">{post.school}</span>
                    </div>
                    <h4 className="text-lg font-bold text-emerald-950 mb-4 line-clamp-2">{post.title}</h4>
                    <div className="flex items-center justify-between mt-auto pt-6 border-t border-emerald-50">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-[10px] font-bold text-emerald-700">{post.author[0]}</div>
                        <span className="text-xs font-bold text-emerald-900">{post.author}</span>
                      </div>
                      <div className="flex items-center gap-4">
                        <button onClick={(e) => { e.stopPropagation(); handleLike(post.id); }} className="flex items-center gap-1.5 group">
                          <Heart className="w-4 h-4 text-emerald-400 group-hover:fill-emerald-500 transition-colors" />
                          <span className="text-xs font-bold text-emerald-800/60">{post.likes}</span>
                        </button>
                        <MessageSquare className="w-4 h-4 text-emerald-400" />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 px-6 overflow-hidden">
          <div className="max-w-5xl mx-auto rounded-[3.5rem] bg-emerald-950 p-16 text-center relative shadow-2xl">
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6 leading-tight">
                Tri thức không biên giới <br/> <span className="text-emerald-400">Dành riêng cho Gen Z</span>
              </h2>
              <p className="text-emerald-100/60 text-lg mb-12 max-w-xl mx-auto">
                Hơn 500,000 sinh viên từ 50 trường đại học đã kết nối. Còn bạn thì sao?
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                 <button 
                  onClick={handleLogin}
                  className="bg-emerald-400 text-emerald-950 px-10 py-4 rounded-full font-bold text-lg hover:bg-emerald-300 transition-all shadow-xl shadow-emerald-400/20"
                 >
                   Bắt đầu nạp kiến thức
                 </button>
                 <button className="bg-white/10 text-white border border-white/10 px-10 py-4 rounded-full font-bold text-lg hover:bg-white/20 transition-all">
                   Tải App cho Mobile
                 </button>
              </div>
            </div>
            
            {/* Shapes */}
            <div className="absolute top-0 left-0 w-64 h-64 bg-emerald-500/20 blur-[100px] -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-emerald-500/20 blur-[100px] translate-x-1/2 translate-y-1/2" />
          </div>
        </section>
      </main>

      <footer className="py-20 bg-white border-t border-emerald-50">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-emerald-600 rounded-lg flex items-center justify-center">
                <BookOpen className="text-white w-6 h-6" />
              </div>
              <span className="font-display font-bold text-2xl text-emerald-950">Uni-Library Hub</span>
            </div>
            <p className="text-emerald-900/60 leading-relaxed max-w-sm mb-6">
              Nền tảng tri thức số liên trường lớn nhất Việt Nam, kết nối hàng triệu sinh viên qua mạng lưới tài liệu số khổng lồ.
            </p>
            <div className="flex gap-4">
               {["Facebook", "Instagram", "LinkedIn"].map(s => (
                 <a key={s} href="#" className="h-8 w-8 rounded bg-emerald-50 flex items-center justify-center text-emerald-600 hover:bg-emerald-600 hover:text-white transition-all text-[10px] font-bold">{s[0]}</a>
               ))}
            </div>
          </div>
          <div>
            <h4 className="font-bold text-emerald-950 mb-6 font-display">Tài nguyên</h4>
            <ul className="space-y-4 text-sm text-emerald-900/60 font-medium">
              <li><a href="#" className="hover:text-emerald-600">Thành phố sách số</a></li>
              <li><a href="#" className="hover:text-emerald-600">Podcast học thuật</a></li>
              <li><a href="#" className="hover:text-emerald-600">Sơ đồ tư duy</a></li>
              <li><a href="#" className="hover:text-emerald-600">Đề thi mẫu</a></li>
            </ul>
          </div>
          <div>
             <h4 className="font-bold text-emerald-950 mb-6 font-display">Pháp lý</h4>
             <ul className="space-y-4 text-sm text-emerald-900/60 font-medium">
              <li><a href="#" className="hover:text-emerald-600">Chính sách bảo mật</a></li>
              <li><a href="#" className="hover:text-emerald-600">Điều khoản sử dụng</a></li>
              <li><a href="#" className="hover:text-emerald-600">Bản quyền số</a></li>
              <li><a href="#" className="hover:text-emerald-600">Liên hệ hỗ trợ</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 pt-12 mt-12 border-t border-emerald-50 text-center text-[10px] font-bold text-emerald-900/30 tracking-widest uppercase">
          © 2024 Uni-Library Hub Project. Built for Vietnamese Students.
        </div>
      </footer>
    </div>
  );
}
