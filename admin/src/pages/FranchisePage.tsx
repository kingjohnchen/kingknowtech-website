import { useState } from 'react';
import { Card, Table, Button, Space, Tag, Modal, Descriptions, message } from 'antd';
import { EyeOutlined, CheckOutlined, CloseOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';

interface FranchiseRecord {
  id: number;
  applicant_name: string;
  phone: string;
  email: string;
  city: string;
  investment_budget: string;
  status: string;
  message: string;
  created_at: string;
}

const budgetMap: Record<string, string> = {
  channel_partner: '渠道合作',
  'tech_partner': '技术合作',
  'project_partner': '项目合作',
  strategic_partner: '战略合作',
};

const statusColors: Record<string, string> = {
  pending: 'orange',
  approved: 'green',
  rejected: 'red',
};

const statusLabels: Record<string, string> = {
  pending: '待审核',
  approved: '已通过',
  rejected: '已拒绝',
};

const mockApplications: FranchiseRecord[] = [
  { id: 1, applicant_name: '张先生', phone: '138****1234', email: 'zhang@example.com', city: '成都', investment_budget: 'project_partner', status: 'pending', message: '希望在成都高新区开展渠道合作', created_at: '2026-08-25' },
  { id: 2, applicant_name: '李女士', phone: '139****5678', email: 'li@example.com', city: '武汉', investment_budget: 'tech_partner', status: 'pending', message: '对信息技术行业非常感兴趣，希望了解更多合作政策', created_at: '2026-08-23' },
  { id: 3, applicant_name: '王先生', phone: '136****9012', email: 'wang@example.com', city: '南京', investment_budget: 'strategic_partner', status: 'approved', message: '计划在华东区域开展项目合作', created_at: '2026-08-20' },
  { id: 4, applicant_name: '赵女士', phone: '135****3456', email: 'zhao@example.com', city: '重庆', investment_budget: 'channel_partner', status: 'rejected', message: '', created_at: '2026-08-18' },
  { id: 5, applicant_name: '刘先生', phone: '137****7890', email: 'liu@example.com', city: '西安', investment_budget: 'tech_partner', status: 'pending', message: '有丰富的政企客户资源，希望开展战略合作', created_at: '2026-08-15' },
];

export function FranchisePage() {
  const [applications] = useState(mockApplications);
  const [detailOpen, setDetailOpen] = useState(false);
  const [currentRecord, setCurrentRecord] = useState<FranchiseRecord | null>(null);

  const handleView = (record: FranchiseRecord) => {
    setCurrentRecord(record);
    setDetailOpen(true);
  };

  const columns: ColumnsType<FranchiseRecord> = [
    { title: 'ID', dataIndex: 'id', width: 60 },
    { title: '申请人', dataIndex: 'applicant_name' },
    { title: '联系电话', dataIndex: 'phone' },
    { title: '意向城市', dataIndex: 'city' },
    {
      title: '合作类型',
      dataIndex: 'investment_budget',
      render: (v: string) => budgetMap[v] || v,
    },
    {
      title: '状态',
      dataIndex: 'status',
      render: (v: string) => <Tag color={statusColors[v]}>{statusLabels[v]}</Tag>,
    },
    { title: '申请日期', dataIndex: 'created_at' },
    {
      title: '操作',
      width: 200,
      render: (_, record) => (
        <Space>
          <Button type="link" size="small" icon={<EyeOutlined />} onClick={() => handleView(record)}>查看</Button>
          {record.status === 'pending' && (
            <>
              <Button type="link" size="small" icon={<CheckOutlined />} style={{ color: '#52c41a' }} onClick={() => message.success('已通过')}>通过</Button>
              <Button type="link" size="small" icon={<CloseOutlined />} danger onClick={() => message.success('已拒绝')}>拒绝</Button>
            </>
          )}
        </Space>
      ),
    },
  ];

  return (
    <Card title="合作申请管理">
      <Table columns={columns} dataSource={applications} rowKey="id" pagination={{ pageSize: 10 }} />

      <Modal title="申请详情" open={detailOpen} onCancel={() => setDetailOpen(false)} footer={null} width={600}>
        {currentRecord && (
          <Descriptions bordered column={2}>
            <Descriptions.Item label="申请人">{currentRecord.applicant_name}</Descriptions.Item>
            <Descriptions.Item label="联系电话">{currentRecord.phone}</Descriptions.Item>
            <Descriptions.Item label="邮箱">{currentRecord.email}</Descriptions.Item>
            <Descriptions.Item label="意向城市">{currentRecord.city}</Descriptions.Item>
            <Descriptions.Item label="合作类型">{budgetMap[currentRecord.investment_budget]}</Descriptions.Item>
            <Descriptions.Item label="状态">
              <Tag color={statusColors[currentRecord.status]}>{statusLabels[currentRecord.status]}</Tag>
            </Descriptions.Item>
            <Descriptions.Item label="申请日期" span={2}>{currentRecord.created_at}</Descriptions.Item>
            <Descriptions.Item label="留言" span={2}>{currentRecord.message || '无'}</Descriptions.Item>
          </Descriptions>
        )}
      </Modal>
    </Card>
  );
}
