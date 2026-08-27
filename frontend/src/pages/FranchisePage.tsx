import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { PageHeader } from '../components/shared/PageHeader'
import './FranchisePage.css'

const franchiseAdvantages = [
  { icon: '\u{1F3E2}', title: '成熟运营模式', desc: '20年连锁运营经验，成熟的门店管理体系' },
  { icon: '\u{1F4DA}', title: '全方位培训', desc: '从咖啡制作到门店管理，系统化培训课程' },
  { icon: '\u{1F4BB}', title: '数字化管理', desc: '智能POS系统+数据分析，科学管理门店运营' },
  { icon: '\u{1F31F}', title: '品牌影响力', desc: '200+门店品牌势能，共享品牌红利' },
  { icon: '\u{1F4E6}', title: '供应链保障', desc: '全球直采咖啡豆，统一物流配送体系' },
  { icon: '\u{1F4B0}', title: '投资回报', desc: '成熟盈利模型，预计12-18个月回本' },
]

const franchiseSteps = [
  { step: 1, title: '咨询了解', desc: '通过官网或电话了解加盟政策' },
  { step: 2, title: '实地考察', desc: '前往总部或样板门店实地考察' },
  { step: 3, title: '签约合作', desc: '双方达成意向，签署加盟合同' },
  { step: 4, title: '培训筹备', desc: '接受系统培训，完成门店筹备' },
  { step: 5, title: '开业运营', desc: '总部全程指导，顺利开业运营' },
]

export function FranchisePage() {
  const [formData, setFormData] = useState({
    applicant_name: '',
    phone: '',
    email: '',
    city: '',
    investment_budget: '',
    message: '',
    agree_privacy: false,
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <>
      <Helmet>
        <title>加盟合作 - 醇香咖啡</title>
        <meta name="description" content="加入醇香咖啡，共创美好未来。" />
      </Helmet>

      <div className="franchise-page">
        <PageHeader
          title="加盟合作"
          subtitle="携手共创咖啡事业，开启财富新篇章"
          breadcrumbs={[
            { label: '首页', path: '/' },
            { label: '加盟合作' },
          ]}
        />

        <section className="advantages-section">
          <div className="container">
            <h2 className="section-title">加盟优势</h2>
            <div className="advantages-grid">
              {franchiseAdvantages.map((item, index) => (
                <div key={index} className="advantage-card">
                  <div className="advantage-icon">{item.icon}</div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="process-section">
          <div className="container">
            <h2 className="section-title">加盟流程</h2>
            <div className="process-steps">
              {franchiseSteps.map((item, index) => (
                <div key={item.step} className="process-step">
                  <div className="step-number">{item.step}</div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                  {index < franchiseSteps.length - 1 && (
                    <div className="step-arrow">&rarr;</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="form-section">
          <div className="container">
            <h2 className="section-title">加盟申请</h2>
            <div className="form-card">
              {submitted ? (
                <div className="success-message">
                  <div className="success-icon">&#x2705;</div>
                  <h3>申请已提交</h3>
                  <p>感谢您的加盟意向！我们的招商团队将在3个工作日内与您联系。</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="form-row">
                    <div className="form-group">
                      <label>姓名 <span className="required">*</span></label>
                      <input
                        type="text"
                        required
                        value={formData.applicant_name}
                        onChange={(e) => setFormData({ ...formData, applicant_name: e.target.value })}
                        placeholder="请输入您的姓名"
                      />
                    </div>
                    <div className="form-group">
                      <label>手机号 <span className="required">*</span></label>
                      <input
                        type="tel"
                        required
                        pattern="[0-9]{11}"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="请输入手机号"
                      />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label>邮箱 <span className="required">*</span></label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="请输入邮箱地址"
                      />
                    </div>
                    <div className="form-group">
                      <label>意向城市 <span className="required">*</span></label>
                      <input
                        type="text"
                        required
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        placeholder="请输入意向城市"
                      />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>投资预算范围 <span className="required">*</span></label>
                    <select
                      required
                      value={formData.investment_budget}
                      onChange={(e) => setFormData({ ...formData, investment_budget: e.target.value })}
                    >
                      <option value="">请选择</option>
                      <option value="below_200k">20万以下</option>
                      <option value="200k_500k">20-50万</option>
                      <option value="500k_1m">50-100万</option>
                      <option value="above_1m">100万以上</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>留言（选填）</label>
                    <textarea
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="请输入您想了解的内容"
                    />
                  </div>
                  <div className="form-group checkbox-group">
                    <label>
                      <input
                        type="checkbox"
                        required
                        checked={formData.agree_privacy}
                        onChange={(e) => setFormData({ ...formData, agree_privacy: e.target.checked })}
                      />
                      <span>我已阅读并同意《隐私协议》和《加盟条款》</span>
                    </label>
                  </div>
                  <button type="submit" className="btn btn-submit">提交申请</button>
                </form>
              )}
            </div>
          </div>
        </section>
      </div>
    </>
  )
}
