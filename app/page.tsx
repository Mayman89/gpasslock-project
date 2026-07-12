'use client';

export default function Home() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Cảm ơn đã đăng ký! GPASS sẽ gọi lại cho bạn trong 2 giờ làm việc. Hotline: 0912 788 989');
  };

  return (
    <div style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif', margin: 0, padding: 0 }}>
      <style>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { line-height: 1.6; color: #333; }
        a { color: #001f3f; text-decoration: none; }
        button { transition: all 0.3s ease; }
        button:hover { opacity: 0.9; }
        @media (max-width: 768px) {
          header nav { display: none; }
          .hero h1 { font-size: 1.8rem !important; }
          .stats { grid-template-columns: 2fr !important; }
        }
      `}</style>

      {/* Header */}
      <header style={{
        background: 'linear-gradient(135deg, #001f3f 0%, #003d7a 100%)',
        color: 'white',
        padding: '1.5rem 2rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        position: 'sticky',
        top: 0,
        zIndex: 100
      }}>
        <div style={{ fontSize: '1.8rem', fontWeight: 'bold' }}>
          GPASS<span style={{ color: '#ffa500' }}>LOCK</span>
        </div>
        <nav style={{ display: 'flex', gap: '2rem' }}>
          <a href="#loi-ich" style={{ color: 'white' }}>Quyền lợi</a>
          <a href="#vi-sao" style={{ color: 'white' }}>Vì sao GPASS</a>
          <a href="#bang-gia" style={{ color: 'white' }}>Bảng giá</a>
          <a href="#faq" style={{ color: 'white' }}>Hỏi đáp</a>
        </nav>
        <button style={{
          background: '#ffa500',
          color: '#001f3f',
          padding: '0.75rem 1.5rem',
          border: 'none',
          borderRadius: '2rem',
          fontWeight: 'bold',
          cursor: 'pointer'
        }} onClick={() => window.location.href = '#dang-ky'}>
          Đăng ký ngay
        </button>
      </header>

      {/* Hero Section */}
      <section className="hero" style={{
        background: 'linear-gradient(135deg, #001f3f 0%, #003d7a 100%)',
        color: 'white',
        padding: '4rem 2rem',
        textAlign: 'center'
      }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <p style={{ color: '#aaa', fontSize: '0.9rem', marginBottom: '1rem' }}>
            Gói thành viên GPASS · Ra mắt 2026
          </p>
          <h1 style={{ fontSize: '3rem', marginBottom: '1rem', lineHeight: 1.2 }}>
            Khoá điện tử báo pin yếu lúc <span style={{ color: '#ffa500' }}>11 giờ đêm</span> — anh chị sẽ gọi ai?
          </h1>
          <p style={{ fontSize: '1.1rem', marginBottom: '2rem', maxWidth: '800px', margin: '0 auto 2rem' }}>
            Đừng đợi đến lúc đứng trước cửa nhà mình mà không vào được. GPASS chăm sóc khoá cửa nhà anh chị quan năm — <strong>thay pin, bảo dưỡng, cài & xoá vân tay, mật mã, thẻ từ — trọn gói tại nhà.</strong>
          </p>
          <p style={{ color: '#ffa500', fontSize: '1.3rem', fontWeight: 'bold', marginBottom: '2rem' }}>
            Chỉ 200.000đ/năm — rẻ hơn một bữa ăn gia đình, yên tâm 365 ngày
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '2rem', flexWrap: 'wrap' }}>
            <button style={{
              background: '#ffa500',
              color: '#001f3f',
              padding: '1rem 2rem',
              border: 'none',
              borderRadius: '0.5rem',
              fontSize: '1rem',
              fontWeight: 'bold',
              cursor: 'pointer'
            }} onClick={() => window.location.href = '#dang-ky'}>
              🔐 Đăng ký gói 200K/năm
            </button>
            <button style={{
              background: 'transparent',
              color: 'white',
              padding: '1rem 2rem',
              border: '2px solid white',
              borderRadius: '0.5rem',
              fontSize: '1rem',
              fontWeight: 'bold',
              cursor: 'pointer'
            }} onClick={() => window.location.href = 'tel:0912788989'}>
              📞 Gọi 0912 788 989
            </button>
          </div>

          {/* Stats */}
          <div className="stats" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '2rem',
            marginTop: '3rem',
            maxWidth: '1000px',
            margin: '3rem auto 0'
          }}>
            {[
              { number: '15 năm', label: 'Kinh nghiệm thực chiến' },
              { number: '3.500+', label: 'Khách hàng tin dùng' },
              { number: '100+', label: 'Dự án khách sạn & chung cư' },
              { number: '8 hãng', label: 'Đại lý ủy quyền chính thức' }
            ].map((stat, i) => (
              <div key={i} style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>{stat.number}</div>
                <div style={{ fontSize: '0.9rem', opacity: 0.9 }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Problems Section */}
      <section id="loi-ich" style={{ padding: '3rem 2rem', maxWidth: '1200px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '2rem', textAlign: 'center', color: '#001f3f' }}>
          Những tình huống này, nhà nào dùng khoá điện tử cũng sẽ gặp
        </h2>
        <p style={{ textAlign: 'center', marginBottom: '3rem' }}>
          Khoá điện tử rất tiện — cho đến ngày nó trục trặc mà anh chị không biết gọi ai.
        </p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '2rem'
        }}>
          {[
            { title: '📍 Pin chết bất ngờ', desc: 'Pin AAA/AA chỉ dùng được 6–12 tháng. Đa số chủ nhà không nhớ thay' },
            { title: '👆 Vân tay khó nhận', desc: 'Trời nồm ẩm làm cảm biến kém nhạy. Con bấm mãi không mở được' },
            { title: '🔐 Mã cũ không ai xoá', desc: 'Người giúp việc đã nghỉ, nhưng mã vẫn nằm trong khoá nhà' },
            { title: '🛠️ Gọi thợ thì lo bị chém', desc: 'Thợ lẻ không rành khoá điện tử, giá lúc nguy cấp bao nhiêu thì nói' }
          ].map((item, i) => (
            <div key={i} style={{
              background: '#f5f5f5',
              padding: '2rem',
              borderRadius: '0.5rem',
              borderLeft: '4px solid #ffa500'
            }}>
              <h3 style={{ color: '#001f3f', marginBottom: '1rem' }}>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Benefits Section */}
      <section id="vi-sao" style={{
        padding: '3rem 2rem',
        maxWidth: '1200px',
        margin: '0 auto',
        background: '#f9f9f9'
      }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '2rem', textAlign: 'center', color: '#001f3f' }}>
          Gói Chăm Sóc Khoá Tại Nhà GPASS — 200.000đ/năm
        </h2>
        <p style={{ textAlign: 'center', marginBottom: '3rem' }}>
          Một số điện thoại tin được cho cái khoá cửa nhà anh chị
        </p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '2rem',
          marginBottom: '3rem'
        }}>
          {[
            { icon: '🔋', title: 'Thay pin mới chính hãng', desc: 'Pin AAA/AA chính hãng thay đúng chu kỳ' },
            { icon: '🔧', title: 'Bảo dưỡng kỹ thuật định kỳ', desc: 'Vệ sinh cảm biến, kiểm tra chốt và thân khoá' },
            { icon: '🖐️', title: 'Cài & xoá vân tay, mật mã, thẻ từ', desc: 'Kỹ thuật viên cài đặt và dọn sạch mã cũ' }
          ].map((item, i) => (
            <div key={i} style={{
              background: 'white',
              padding: '2rem',
              border: '1px solid #ddd',
              borderRadius: '0.5rem',
              textAlign: 'center'
            }}>
              <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>{item.icon}</div>
              <h3 style={{ color: '#001f3f', marginBottom: '1rem' }}>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>

        <h3 style={{ marginTop: '3rem', marginBottom: '1.5rem', color: '#001f3f' }}>Quyền lợi thành viên trong 1 năm</h3>
        <ul style={{ maxWidth: '600px', margin: '0 auto' }}>
          {[
            '01 lượt bảo dưỡng định kỳ tận nhà mỗi năm — kèm thay pin AAA/AA',
            'Cài đặt thêm / xoá vân tay, mật mã, thẻ từ',
            'Hỗ trợ từ xa qua Zalo OA không giới hạn',
            'Ưu tiên cứu hộ trong ngày khi khoá gặp sự cố',
            'Checklist bảo dưỡng 15 bước, có ảnh xác nhận',
            'Nhận chăm sóc mọi hãng khoá'
          ].map((item, i) => (
            <li key={i} style={{
              paddingLeft: '2rem',
              marginBottom: '0.5rem',
              position: 'relative',
              listStyle: 'none'
            }}>
              <span style={{ position: 'absolute', left: 0, color: '#ffa500', fontWeight: 'bold' }}>✓</span>
              {item}
            </li>
          ))}
        </ul>
      </section>

      {/* Pricing Section */}
      <section id="bang-gia" style={{ padding: '3rem 2rem', maxWidth: '1200px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '2rem', textAlign: 'center', color: '#001f3f' }}>
          Bảng giá minh bạch — không phí ẩn
        </h2>
        <p style={{ textAlign: 'center', marginBottom: '3rem' }}>
          Một mức giá, in thẳng lên trang này. Đúng giá đó quanh năm.
        </p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2rem'
        }}>
          {[
            {
              title: 'Gói Gia Đình',
              price: '200.000',
              period: '/khoá/năm',
              highlight: '⭐ Ưu đãi ra mắt — Giữ giá trọn đời',
              featured: true
            },
            {
              title: 'Gói Khách Sạn & Toà Nhà',
              price: 'Giá theo phòng',
              period: '— chiết khấu theo quy mô',
              highlight: 'Cam kết SLA: phản hồi 2 giờ, có mặt trong ngày',
              featured: false
            }
          ].map((card, i) => (
            <div key={i} style={{
              background: 'white',
              border: card.featured ? '2px solid #ffa500' : '2px solid #ddd',
              borderRadius: '0.5rem',
              padding: '2rem',
              textAlign: 'center',
              transform: card.featured ? 'scale(1.05)' : 'scale(1)'
            }}>
              <h3>{card.title}</h3>
              <p style={{ color: '#666', marginBottom: '1rem' }}>Cho mỗi khoá điện tử tại nhà</p>
              <div style={{ fontSize: '2.5rem', color: '#001f3f', margin: '1rem 0' }}>
                <span style={{ color: '#ffa500' }}>{card.price}</span>đ
              </div>
              <p style={{ color: '#666', marginBottom: '1.5rem' }}>{card.period}</p>
              <p style={{ color: '#ffa500', fontWeight: 'bold', marginBottom: '1.5rem' }}>{card.highlight}</p>
              <ul style={{ textAlign: 'left', marginBottom: '1.5rem', listStyle: 'none', padding: 0 }}>
                {[
                  'Thay pin AAA/AA chính hãng',
                  'Bảo dưỡng kỹ thuật định kỳ tận nhà',
                  'Cài & xoá vân tay, mật mã, thẻ từ',
                  'Hỗ trợ Zalo không giới hạn',
                  'Ưu tiên cứu hộ trong ngày'
                ].map((feature, j) => (
                  <li key={j} style={{ paddingLeft: '2rem', position: 'relative', marginBottom: '0.5rem' }}>
                    <span style={{ position: 'absolute', left: 0, color: '#ffa500' }}>✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
              <button style={{
                width: '100%',
                background: '#ffa500',
                color: '#001f3f',
                padding: '1rem',
                border: 'none',
                borderRadius: '0.5rem',
                fontWeight: 'bold',
                cursor: 'pointer'
              }} onClick={() => window.location.href = '#dang-ky'}>
                Đăng ký ngay
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" style={{
        padding: '3rem 2rem',
        maxWidth: '1200px',
        margin: '0 auto',
        background: '#f9f9f9'
      }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '2rem', textAlign: 'center', color: '#001f3f' }}>
          Câu hỏi thường gặp
        </h2>
        <p style={{ textAlign: 'center', marginBottom: '3rem' }}>
          Anh chị còn băn khoăn gì, gọi thẳng 0912 788 989
        </p>

        {[
          { q: 'Khoá nhà tôi không mua ở GPASS, có đăng ký được không?', a: 'Được. GPASS nhận chăm sóc mọi hãng khoá điện tử' },
          { q: '200K/năm gồm những gì, có phí ẩn không?', a: 'Gói gồm: 1 lượt bảo dưỡng, thay pin, cài/xoá vân tay. Không có phí ẩn' },
          { q: 'Nhà tôi ở đâu thì được phục vụ?', a: 'Hiện phục vụ Vĩnh Phúc và Hà Nội, đang mở rộng' },
          { q: 'Khoá hỏng nặng thì sao?', a: 'Gói bao trọn bảo dưỡng. Nếu cần thay linh kiện, báo giá trước' },
          { q: 'Vì sao rẻ vậy — có bẫy gì không?', a: 'Không có bẫy. GPASS đã có 3.500+ khách và hệ thống tối ưu' }
        ].map((item, i) => (
          <div key={i} style={{
            background: 'white',
            marginBottom: '1rem',
            border: '1px solid #ddd',
            borderRadius: '0.5rem',
            padding: '1.5rem'
          }}>
            <h3 style={{ color: '#001f3f', marginBottom: '0.5rem', cursor: 'pointer' }}>{item.q}</h3>
            <p>{item.a}</p>
          </div>
        ))}
      </section>

      {/* Signup Section */}
      <section id="dang-ky" style={{
        background: '#001f3f',
        color: 'white',
        textAlign: 'center',
        padding: '4rem 2rem'
      }}>
        <h2 style={{ color: 'white', marginBottom: '2rem' }}>Đăng ký gói 200K/năm — giữ giá trọn đời</h2>
        <p style={{ marginBottom: '2rem' }}>Điền thông tin bên dưới, GPASS gọi lại xác nhận trong 2 giờ làm việc.</p>

        <div style={{ maxWidth: '600px', margin: '0 auto', background: 'rgba(255,255,255,0.1)', padding: '2rem', borderRadius: '1rem' }}>
          <form onSubmit={handleSubmit} style={{ textAlign: 'left' }}>
            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Họ và tên *</label>
              <input type="text" placeholder="Ví dụ: Nguyễn Văn An" required
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '1px solid #ddd',
                  borderRadius: '0.5rem',
                  fontSize: '1rem',
                  color: '#333'
                }} />
            </div>
            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Số điện thoại (Zalo) *</label>
              <input type="tel" placeholder="09xx xxx xxx" required
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '1px solid #ddd',
                  borderRadius: '0.5rem',
                  fontSize: '1rem',
                  color: '#333'
                }} />
            </div>
            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Khu vực</label>
              <select style={{
                width: '100%',
                padding: '0.75rem',
                border: '1px solid #ddd',
                borderRadius: '0.5rem',
                fontSize: '1rem',
                color: '#333'
              }}>
                <option>Vĩnh Phúc</option>
                <option>Hà Nội</option>
                <option>Tỉnh / thành khác</option>
              </select>
            </div>
            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Số lượng khoá cần chăm sóc</label>
              <select style={{
                width: '100%',
                padding: '0.75rem',
                border: '1px solid #ddd',
                borderRadius: '0.5rem',
                fontSize: '1rem',
                color: '#333'
              }}>
                <option>1 khoá</option>
                <option>2–4 khoá</option>
                <option>5+ khoá / toà nhà / khách sạn</option>
              </select>
            </div>
            <button type="submit" style={{
              width: '100%',
              background: '#ffa500',
              color: '#001f3f',
              padding: '1rem',
              border: 'none',
              borderRadius: '0.5rem',
              fontWeight: 'bold',
              fontSize: '1rem',
              cursor: 'pointer'
            }}>
              🔐 Giữ chỗ giá 200K/năm
            </button>
          </form>
          <p style={{ fontSize: '0.9rem', marginTop: '1rem', opacity: 0.8 }}>
            Bấm đăng ký = đồng ý để GPASS liên hệ tư vấn. Không phát sinh chi phí.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        background: '#001f3f',
        color: 'white',
        padding: '3rem 2rem',
        textAlign: 'center',
        borderTop: '1px solid rgba(255,255,255,0.1)'
      }}>
        <h3 style={{ marginBottom: '1rem' }}>GPASSLOCK × Hà Dũng Security</h3>
        <p style={{ marginBottom: '1rem' }}>
          Công ty TNHH SX & TM Hà Dũng<br />
          907 Đại lộ Hùng Vương, TP. Vĩnh Phúc
        </p>
        <p style={{ marginBottom: '2rem' }}>
          <strong>Hotline / Zalo:</strong> <a href="tel:0912788989" style={{ color: '#ffa500' }}>0912 788 989</a><br />
          <strong>Website:</strong> <a href="https://gpasshome.com" style={{ color: '#ffa500' }}>gpasshome.com</a>
        </p>
        <p style={{ opacity: 0.8 }}>
          © 2026 GPASSLOCK — Giải pháp An ninh Thông minh · 15 Năm Kinh Nghiệm Thực Chiến
        </p>
      </footer>
    </div>
  );
}
