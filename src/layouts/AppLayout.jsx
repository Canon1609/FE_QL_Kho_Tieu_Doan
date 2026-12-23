import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { useAuth } from '../context/useAuth'
import ErrorBoundary from '../components/ErrorBoundary'

export default function AppLayout() {
  const { user, signOut } = useAuth()
  const location = useLocation()
  useEffect(() => {
    const content = document.querySelector('.shell-content')
    if (content) content.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [location.pathname])
  return <div className="app-shell">
    <aside className="sidebar"><div className="brand"><img src={`${import.meta.env.BASE_URL}Logo_QSQK7.png`} alt="Logo Trường Quân sự Quân khu 7" /><span className="brand-title"><span>Hệ thống quản lý</span><span>doanh trại</span><span>Tiểu đoàn 5</span></span></div>
      <nav aria-label="Điều hướng chính">
        <NavLink className="nav-primary" to="/" end>Tổng quan</NavLink>
        <NavLink className="nav-primary" to="/account/security">Tài khoản cá nhân</NavLink>
        <div className="nav-group" role="group" aria-labelledby="nav-catalog">
          <span className="nav-heading" id="nav-catalog">Quản lý kho · Danh mục</span>
          <div className="nav-submenu">
            <NavLink to="/catalog/materials">Vật chất</NavLink>
            <NavLink to="/catalog/categories">Loại vật chất</NavLink>
            <NavLink to="/catalog/units">Đơn vị tính</NavLink>
          </div>
        </div>
        <NavLink className="nav-primary" to="/stock/search">Tra cứu vật chất</NavLink>
        <NavLink className="nav-primary" to="/stock/damage-loss">Vật chất hỏng, mất</NavLink>
        <NavLink className="nav-primary" to="/reports">Thống kê và báo cáo</NavLink>
        {user.role.code === 'BATTALION_ADMIN' && <>
          <div className="nav-group" role="group" aria-labelledby="nav-stock">
            <span className="nav-heading" id="nav-stock">Quản lý kho · Giao dịch</span>
            <div className="nav-submenu">
              <NavLink to="/stock/receipts">Nhập kho</NavLink>
              <NavLink to="/stock/issue">Cấp phát</NavLink>
              <NavLink to="/stock/recall">Thu hồi</NavLink>
              <NavLink to="/stock/internal-transfer">Điều chuyển nội bộ</NavLink>
              <NavLink to="/stock/borrow">Mượn / Trả</NavLink>
              <NavLink to="/stock/locations">Địa điểm lưu giữ</NavLink>
              <NavLink to="/stock/balance">Tồn kho</NavLink>
              <NavLink to="/company/assets">Tài sản đơn vị</NavLink>
            </div>
          </div>
          <div className="nav-group" role="group" aria-labelledby="nav-admin">
            <span className="nav-heading" id="nav-admin">Quản trị Tiểu đoàn</span>
            <div className="nav-submenu"><NavLink to="/admin/accounts">Tài khoản</NavLink></div>
          </div>
        </>}
        {user.role.code === 'COMPANY_ADMIN' && <div className="nav-group" role="group" aria-labelledby="nav-company">
          <span className="nav-heading" id="nav-company">Đơn vị của tôi</span>
          <div className="nav-submenu"><NavLink to="/company/assets">Vật chất của Đại đội</NavLink><NavLink to="/stock/borrow">Mượn / Trả</NavLink><NavLink to="/stock/locations">Địa điểm lưu giữ</NavLink></div>
        </div>}
      </nav>
    </aside>
    <div className="shell-main"><header className="shell-header">
      <div><p className="eyebrow">HỆ THỐNG NỘI BỘ</p><h1>Hệ thống quản lý doanh trại Tiểu đoàn 5</h1></div>
      <div className="account"><span>{user.full_name}<small>{user.role.name} · {user.unit.name}</small></span><button type="button" onClick={signOut}>Đăng xuất</button></div>
    </header><main className="shell-content"><ErrorBoundary resetKey={window.location.pathname}><Outlet /></ErrorBoundary></main></div>
  </div>
}
