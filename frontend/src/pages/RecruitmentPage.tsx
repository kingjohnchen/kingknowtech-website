import { useState, useEffect } from 'react'
import { Helmet } from 'react-helmet-async'
import { PageHeader } from '../components/shared/PageHeader'
import { getRecruitments } from '../services/contentApi'
import './RecruitmentPage.css'

export function RecruitmentPage() {
  const [activeTab, setActiveTab] = useState<'social' | 'campus'>('social')
  const [jobs, setJobs] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let mounted = true
    setLoading(true)
    getRecruitments({ is_active: true })
      .then(list => {
        if (!mounted) return
        setJobs(list)
        setLoading(false)
      })
      .catch(err => {
        if (!mounted) return
        console.error('招聘数据加载失败', err)
        setError('数据加载失败，请稍后重试')
        setLoading(false)
      })
    return () => { mounted = false }
  }, [])

  const socialJobs = jobs.filter(r => r.channel === 'social')
  const campusJobs = jobs.filter(r => r.channel === 'campus')
  const currentJobs = activeTab === 'social' ? socialJobs : campusJobs

  if (error) {
    return <div className="container" style={{ padding: '4rem 0', textAlign: 'center' }}>{error}</div>
  }

  return (
    <>
      <Helmet>
        <title>人才招聘 - 锦囊信息</title>
        <meta name="description" content="加入锦囊信息，共创美好未来。" />
      </Helmet>
      <div className="recruitment-page">
        <PageHeader
          title="人才招聘"
          subtitle="加入锦囊，与我们一起创造数字化未来"
          breadcrumbs={[
            { label: '首页', path: '/' },
            { label: '人才招聘' },
          ]}
        />
        <div className="container">
          <div className="recruitment-tabs">
            <button
              className={`tab-btn ${activeTab === 'social' ? 'active' : ''}`}
              onClick={() => setActiveTab('social')}
            >
              社会招聘
            </button>
            <button
              className={`tab-btn ${activeTab === 'campus' ? 'active' : ''}`}
              onClick={() => setActiveTab('campus')}
            >
              校园招聘
            </button>
          </div>
          {activeTab === 'campus' && (
            <div className="campus-intro">
              <div className="campus-intro-grid">
                <div className="campus-intro-image">
                  <div className="image-placeholder" style={{ aspectRatio: '1/1' }}>
                    <span>校招宣传图</span>
                  </div>
                </div>
                <div className="campus-intro-content">
                  <h2>2027届校园招聘计划</h2>
                  <p>锦囊信息面向2027届应届毕业生，提供多个岗位机会，期待与优秀的你一起成长。</p>
                  <div className="campus-timeline">
                    <div className="timeline-item">
                      <span className="timeline-dot"></span>
                      <div>
                        <strong>网申</strong>
                        <span>9-10月</span>
                      </div>
                    </div>
                    <div className="timeline-item">
                      <span className="timeline-dot"></span>
                      <div>
                        <strong>笔试</strong>
                        <span>10-11月</span>
                      </div>
                    </div>
                    <div className="timeline-item">
                      <span className="timeline-dot"></span>
                      <div>
                        <strong>Offer</strong>
                        <span>12月</span>
                      </div>
                    </div>
                    <div className="timeline-item">
                      <span className="timeline-dot"></span>
                      <div>
                        <strong>入职</strong>
                        <span>2027年7月</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
          <div className="jobs-section">
            <h2 className="jobs-section-title">在招职位</h2>
            <p className="jobs-section-desc">
              {activeTab === 'social'
                ? '寻找志同道合的伙伴，共同书写锦囊故事'
                : '与锦囊同行，开启你的职业旅程'}
            </p>
            {loading ? (
              <div style={{ textAlign: 'center', padding: '2rem 0' }}>加载中...</div>
            ) : (
              <div className="jobs-list">
                {currentJobs.map(job => (
                  <div key={job.id} className="job-card">
                    <div className="job-card-left">
                      <h3 className="job-title">{job.title_zh}</h3>
                      <div className="job-meta">
                        <span className="job-tag">{job.department}</span>
                        <span className="job-tag">{job.location}</span>
                        <span className="job-tag">{job.job_type === 'full_time' ? '全职' : '兼职'}</span>
                      </div>
                    </div>
                    <div className="job-card-right">
                      <div className="job-salary">
                        {(job.salary_min / 1000).toFixed(0)}K - {(job.salary_max / 1000).toFixed(0)}K
                      </div>
                      <div className="job-details">
                        <span>学历：{job.education}</span>
                        {job.experience_years > 0 && (
                          <span>经验：{job.experience_years}年以上</span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
                {currentJobs.length === 0 && (
                  <div style={{ textAlign: 'center', padding: '2rem 0', color: '#999' }}>暂无招聘职位</div>
                )}
              </div>
            )}
          </div>
          {activeTab === 'campus' && (
            <div className="campus-contact">
              <p>简历投递邮箱：</p>
              <a href="mailto:kingknow@jinnang.tech" className="email-link">
                kingknow@jinnang.tech
              </a>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
