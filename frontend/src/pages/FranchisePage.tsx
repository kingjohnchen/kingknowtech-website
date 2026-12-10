import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { PageHeader } from '../components/shared/PageHeader'
import './FranchisePage.css'

const franchiseAdvantages = [
  { icon: '\u{1F3E2}', title: '成熟运营模式', desc: '5年专业积累，成熟的项目交付体系' },
  { icon: '\u{1F4DA}', title: '全方位培训', desc: '从技术能力到项目管理，系统化培训课程' },
  { icon: '\u{1F4BB}', title: '数字化管理', desc: '智能交付平台+数据分析，科学管理项目全流程' },
  { icon: '\u{1F31F}', title: '品牌影响力', desc: '1000+客户成功实践，共享数字化红利' },
  { icon: '\u{1F4E6}', title: '技术保障', desc: '自主核心技术与标准化交付体系，保障项目高质量落地' },
  { icon: '\u{1F4B0}', title: '合作价值', desc: '成熟合作模式，共享数字化市场增长红利' },
]

const franchiseSteps = [
  { step: 1, title: '咨询了解', desc: '通过官网或电话了解合作政策' },
  { step: 2, title: '案例考察', desc: '前往总部或标杆客户案例考察' },
  { step: 3, title: '签约合作', desc: '双方达成意向，签署合作协议' },
  { step: 4, title: '培训筹备', desc: '接受系统培训，完成网点筹备' },
  { step: 5, title: '正式运营', desc: '总部全程支持，顺利开展业务' },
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

  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.agree_privacy) return
    setSubmitting(true)
    setSubmitError('')
    try {
      const res = await fetch('/api/v1/franchise-applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          applicant_name: formData.applicant_name,
          phone: formData.phone,
          email: formData.email,
          city: formData.city,
          investment_budget: formData.investment_budget,
          message: formData.message || undefined,
        }),
      })
      if (!res.ok) {
        const err = await res.json().catch(() => ({}))
        throw new Error(err.detail?.[0]?.msg || err.message || '\u63d0\u4ea4\u5931\u8d25')
      }
      setSubmitted(true)
    } catch (err: any) {
      setSubmitError(err.message || '\u7f51\u7edc\u9519\u8bef\uff0c\u8bf7\u7a0d\u540e\u91cd\u8bd5')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      <Helmet>
        <title>商务合作 - 锦囊信息</title>
        <meta name="description" content="与锦囊信息携手合作，共创数字化与智能化未来。" />
      </Helmet>

      <div className="franchise-page">
        <PageHeader
          title="商务合作"
          subtitle="携手共创数字未来，共享技术红利"
          breadcrumbs={[
            { label: '首页', path: '/' },
            { label: '商务合作' },
          ]}
        />

        <section className="advantages-section">
          <div className="container">
            <h2 className="section-title">合作优势</h2>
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
            <h2 className="section-title">合作流程</h2>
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
            <h2 className="section-title">合作申请</h2>
            <div className="form-card">
              {submitted ? (
                <div className="success-message">
                  <div className="success-icon">&#x2705;</div>
                  <h3>申请已提交</h3>
                  <p>感谢您的合作意向！我们的商务团队将在3个工作日内与您联系。</p>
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
                    <label>合作类型 <span className="required">*</span></label>
                    <select
                      required
                      value={formData.investment_budget}
                      onChange={(e) => setFormData({ ...formData, investment_budget: e.target.value })}
                    >
                      <option value="">请选择</option>
                      <option value="channel_partner">渠道合作</option>
                      <option value="tech_partner">技术合作</option>
                      <option value="project_partner">项目合作</option>
                      <option value="strategic_partner">战略合作</option>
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
                      <span>我已阅读并同意《隐私协议》和《合作条款》</span>
                    </label>
                  </div>
                  {submitError && <div style={{ color: "#ff4d4f", marginBottom: 12, textAlign: "center" }}>{submitError}</div>}
                  <button type="submit" className="btn btn-submit" disabled={submitting}>{submitting ? "提交中..." : "提交申请"}</button>
                </form>
              )}
            </div>
          </div>
        </section>
      </div>
    </>
  )
}
