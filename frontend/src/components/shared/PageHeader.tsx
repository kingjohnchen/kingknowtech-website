import { Link } from 'react-router-dom'
import './PageHeader.css'

interface BreadcrumbItem {
  label: string
  path?: string
}

interface PageHeaderProps {
  title: string
  subtitle: string
  breadcrumbs: BreadcrumbItem[]
}

export function PageHeader({ title, subtitle, breadcrumbs }: PageHeaderProps) {
  return (
    <div className="page-header">
      <div className="container">
        <nav className="breadcrumb">
          {breadcrumbs.map((item, index) => (
            <span key={index} className="breadcrumb-item">
              {index > 0 && <span className="breadcrumb-sep">/</span>}
              {item.path ? (
                <Link to={item.path}>{item.label}</Link>
              ) : (
                <span>{item.label}</span>
              )}
            </span>
          ))}
        </nav>
        <h1 className="page-title">{title}</h1>
        <p className="page-subtitle">{subtitle}</p>
      </div>
    </div>
  )
}
