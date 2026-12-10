import { useCallback, useEffect, useState } from 'react';
import { Card, Table, Button, Space, Tag, Modal, Descriptions, message, Spin } from 'antd';
import { EyeOutlined, CheckOutlined, CloseOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import request from '@/utils/request';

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

const statusMap: Record<string, { color: string; label: string }> = {
  pending: { color: 'orange', label: '待审核' },
  approved: { color: 'green', label: '已通过' },
  rejected: { color: 'red', label: '已拒绝' },
};

export function FranchisePage() {
  const [applications, setApplications] = useState<FranchiseRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [detailOpen, setDetailOpen] = useState(false);
  const [currentRecord, setCurrentRecord] = useState<FranchiseRecord | null>(null);

  const loadApplications = useCallback(async () => {
    setLoading(true);
    try {
      const res = await request.get<{ items: FranchiseRecord[] }>('/franchise-applications');
      setApplications((res as any).items || []);
    } catch (error) {
      message.error('加载合作申请失败');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void loadApplications(); }, [loadApplications]);

  const handleView = (record: FranchiseRecord) => {
    setCurrentRecord(record);
    setDetailOpen(true);
  };

  // fix: use PUT /review with contacted/rejected status (2026-12-10)
  const handleStatusChange = async (id: number, status: 'contacted' | 'rejected') => {
    try {
      await request.put(`/franchise-applications/${id}/review`, { status });
      message.success(status === 'contacted' ? '审核通过' : '已拒绝');
      await loadApplications();
    } catch (error) {
      message.error('操作失败');
    }
  };

  const columns: ColumnsType<FranchiseRecord> = [
    { title: 'ID', dataIndex: 'id', width: 60 },
    { title: '申请人', dataIndex: 'applicant_name' },
    { title: '电话', dataIndex: 'phone' },
    { title: '城市', dataIndex: 'city' },
    { title: '投资预算', dataIndex: 'investment_budget' },
    {
      title: '状态',
      dataIndex: 'status',
      render: (v: string) => {
        const s = statusMap[v] || { color: 'default', label: v };
        return <Tag color={s.color}>{s.label}</Tag>;
      },
    },
    { title: '申请时间', dataIndex: 'created_at', render: (v: string) => v?.slice(0, 10) },
    {
      title: '操作',
      width: 200,
      render: (_, record) => (
        <Space>
          <Button type="link" size="small" icon={<EyeOutlined />} onClick={() => handleView(record)}>详情</Button>
          {record.status === 'pending' && (
            <>
              <Button type="link" size="small" icon={<CheckOutlined />} onClick={() => handleStatusChange(record.id, 'contacted')}>通过</Button>
              <Button type="link" size="small" danger icon={<CloseOutlined />} onClick={() => handleStatusChange(record.id, 'rejected')}>拒绝</Button>
            </>
          )}
        </Space>
      ),
    },
  ];

  return (
    <Card title="合作申请管理">
      <Spin spinning={loading}>
        <Table columns={columns} dataSource={applications} rowKey="id" pagination={{ pageSize: 10 }} />
      </Spin>
      <Modal
        title="申请详情"
        open={detailOpen}
        footer={null}
        onCancel={() => setDetailOpen(false)}
        width={600}
      >
        {currentRecord && (
          <Descriptions column={1} bordered size="small">
            <Descriptions.Item label="申请人">{currentRecord.applicant_name}</Descriptions.Item>
            <Descriptions.Item label="电话">{currentRecord.phone}</Descriptions.Item>
            <Descriptions.Item label="邮箱">{currentRecord.email || '-'}</Descriptions.Item>
            <Descriptions.Item label="城市">{currentRecord.city}</Descriptions.Item>
            <Descriptions.Item label="投资预算">{currentRecord.investment_budget}</Descriptions.Item>
            <Descriptions.Item label="状态">
              <Tag color={statusMap[currentRecord.status]?.color}>{statusMap[currentRecord.status]?.label || currentRecord.status}</Tag>
            </Descriptions.Item>
            <Descriptions.Item label="申请时间">{currentRecord.created_at}</Descriptions.Item>
            <Descriptions.Item label="留言" span={2}>{currentRecord.message || '无'}</Descriptions.Item>
          </Descriptions>
        )}
      </Modal>
    </Card>
  );
}
