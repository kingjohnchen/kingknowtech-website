import './Footer.css'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <h3 className="footer-title">醇香咖啡</h3>
            <p className="footer-text">百年传承，匠心烘焙</p>
          </div>

          <div className="footer-section">
            <h4 className="footer-subtitle">联系我们</h4>
            <p className="footer-text">电话：400-888-8888</p>
            <p className="footer-text">邮箱：contact@chunxiang.com</p>
            <p className="footer-text">地址：上海市XX区XX路XX号</p>
          </div>

          <div className="footer-section">
            <h4 className="footer-subtitle">快速链接</h4>
            <ul className="footer-links">
              <li><a href="/products">产品中心</a></li>
              <li><a href="/news">新闻资讯</a></li>
              <li><a href="/stores">门店查询</a></li>
              <li><a href="/franchise">加盟合作</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-subtitle">关注我们</h4>
            <p className="footer-text">微信公众号：醇香咖啡</p>
            <p className="footer-text">微博：@醇香咖啡官方</p>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">
            &copy; {currentYear} 醇香咖啡 版权所有 | 沪ICP备XXXXXXXX号
          </p>
        </div>
      </div>
    </footer>
  )
}
