import { useState, useEffect } from 'react'
import { getSiteConfigs } from '../services/contentApi'
import './Footer.css'

export function Footer() {
  const currentYear = new Date().getFullYear()
  const [siteConfig, setSiteConfig] = useState<Record<string, string>>({})

  useEffect(() => {
    let mounted = true
    getSiteConfigs()
      .then(configs => {
        if (!mounted) return
        setSiteConfig(configs)
      })
      .catch(err => {
        console.error('Footer 站点配置加载失败', err)
      })
    return () => { mounted = false }
  }, [])

  const siteName = siteConfig['site_name'] || '锦囊信息'
  const siteSlogan = siteConfig['site_slogan'] || ''
  const contactPhone = siteConfig['contact_phone'] || ''
  const contactEmail = siteConfig['contact_email'] || ''
  const contactAddress = siteConfig['contact_address'] || ''
  const contactWechat = siteConfig['contact_wechat'] || ''
  const contactWeibo = siteConfig['contact_weibo'] || ''
  const beianPolice = siteConfig['beian_police'] || ''
  const beianPoliceUrl = siteConfig['beian_police_url'] || '#'
  const beianIcp = siteConfig['beian_icp'] || ''
  const beianIcpUrl = siteConfig['beian_icp_url'] || '#'

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <h3 className="footer-title">{siteName}</h3>
            <p className="footer-text">{siteSlogan}</p>
          </div>
          <div className="footer-section">
            <h4 className="footer-subtitle">联系我们</h4>
            <p className="footer-text">电话：{contactPhone}</p>
            <p className="footer-text">邮箱：{contactEmail}</p>
            <p className="footer-text">地址：{contactAddress}</p>
          </div>
          <div className="footer-section">
            <h4 className="footer-subtitle">快速链接</h4>
            <ul className="footer-links">
              <li><a href="/products">产品服务</a></li>
              <li><a href="/news">新闻资讯</a></li>
              <li><a href="/stores">服务网点</a></li>
              <li><a href="/franchise">商务合作</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4 className="footer-subtitle">关注我们</h4>
            <p className="footer-text">微信公众号：{contactWechat}</p>
            <p className="footer-text">微博：{contactWeibo}</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p className="footer-copyright">
            &copy; {currentYear} {siteName} 版权所有
          </p>
          <div className="footer-beian">
            {beianPolice && (
              <a
                className="beian-link"
                href={beianPoliceUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg className="beian-icon" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path fill="currentColor" d="M10 1.2 3 4v5.3c0 4.3 2.9 8.2 7 9.5 4.1-1.3 7-5.2 7-9.5V4l-7-2.8Zm0 2.1 5 2v4c0 3.2-2 6.1-5 7.2-3-1.1-5-4-5-7.2v-4l5-2Z"/>
                  <path fill="currentColor" d="m10 5.6.9 2.7h2.8l-2.3 1.7.9 2.7L10 11l-2.3 1.7.9-2.7-2.3-1.7h2.8L10 5.6Z"/>
                </svg>
                <span>{beianPolice}</span>
              </a>
            )}
            {beianIcp && (
              <a
                className="beian-link"
                href={beianIcpUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>{beianIcp}</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </footer>
  )
}
