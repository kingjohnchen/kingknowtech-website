// TODO: 待后端实现操作日志 API (/api/v1/logs) 后替换为真实数据
import { useState } from 'react';
import { Card, Table, Tag, DatePicker, Select, Space } from 'antd';
import type { ColumnsType } from 'antd/es/table';

interface LogRecord {
  id: number;
  operator: string;
  action: string;
  module: string;
  target: string;
  ip: string;
  created_at: string;
}

const mockLogs: LogRecord[] = [
  { id: 1, operator: 'admin', action: '创建', module: '产品管理', target: '企业资源管理平台', ip: '192.168.1.100', created_at: '2026-08-27 14:30:00' },
  { id: 2, operator: 'admin', action: '发布', module: '新闻管理', target: '锦囊信息荣获2026年度优秀服务商', ip: '192.168.1.100', created_at: '2026-08-27 11:20:00' },
  { id: 3, operator: 'editor', action: '编辑', module: '产品管理', target: '客户关系管理系统', ip: '192.168.1.101', created_at: '2026-08-27 10:15:00' },
  { id: 4, operator: 'admin', action: '审核通过', module: '合作管理', target: '张先生-南京', ip: '192.168.1.100', created_at: '2026-08-26 16:45:00' },
  { id: 5, operator: 'operator', action: '新增', module: '网点管理', target: '杭州分公司', ip: '192.168.1.102', created_at: '2026-08-26 14:00:00' },
  { id: 6, operator: 'admin', action: '登录', module: '系统', target: '-', ip: '192.168.1.100', created_at: '2026-08-26 09:00:00' },
  { id: 7, operator: 'editor', action: '删除', module: '案例管理', target: '旧案例', ip: '192.168.1.101', created_at: '2026-08-25 17:30:00' },
  { id: 8, operator: 'admin', action: '修改', module: '用户管理', target: 'editor', ip: '192.168.1.100', created_at: '2026-08-25 15:00:00' },
];

const actionColors: Record<string, string> = {
  '创建': 'green',
  '编辑': 'blue',
  '删除': 'red',
  '发布': 'cyan',
  '新增': 'green',
  '修改': 'blue',
  '审核通过': 'gold',
  '登录': 'default',
};

export function LogsPage() {
  const [logs] = useState(mockLogs);

  const columns: ColumnsType<LogRecord> = [
    { title: 'ID', dataIndex: 'id', width: 60 },
    { title: '操作人', dataIndex: 'operator' },
    { title: '操作', dataIndex: 'action', render: (v: string) => <Tag color={actionColors[v] || 'default'}>{v}</Tag> },
    { title: '模块', dataIndex: 'module' },
    { title: '操作对象', dataIndex: 'target', ellipsis: true },
    { title: 'IP地址', dataIndex: 'ip' },
    { title: '操作时间', dataIndex: 'created_at' },
  ];

  return (
    <Card title="操作日志">
      <Space style={{ marginBottom: 16 }}>
        <DatePicker.RangePicker placeholder={['开始日期', '结束日期']} />
        <Select placeholder="操作人" allowClear style={{ width: 150 }}>
          <Select.Option value="admin">admin</Select.Option>
          <Select.Option value="editor">editor</Select.Option>
          <Select.Option value="operator">operator</Select.Option>
        </Select>
        <Select placeholder="模块" allowClear style={{ width: 150 }}>
          <Select.Option value="product">产品管理</Select.Option>
          <Select.Option value="news">新闻管理</Select.Option>
          <Select.Option value="store">网点管理</Select.Option>
          <Select.Option value="franchise">合作管理</Select.Option>
          <Select.Option value="system">系统</Select.Option>
        </Select>
      </Space>
      <Table columns={columns} dataSource={logs} rowKey="id" pagination={{ pageSize: 15, showTotal: (t) => `共 ${t} 条` }} />
    </Card>
  );
}
