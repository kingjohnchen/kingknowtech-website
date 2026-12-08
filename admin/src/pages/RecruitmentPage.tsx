import { useState } from 'react';
import { Card, Table, Button, Space, Tag, Modal, Form, Input, InputNumber, Select, Switch, message, Popconfirm } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';

interface RecruitmentRecord {
  id: number;
  title_zh: string;
  channel: string;
  department: string;
  location: string;
  job_type: string;
  is_active: boolean;
}

const mockRecruitments: RecruitmentRecord[] = [
  { id: 1, title_zh: '高级后端开发工程师', channel: 'social', department: '生产部', location: '上海', job_type: 'full_time', is_active: true },
  { id: 2, title_zh: '网点运营经理', channel: 'social', department: '运营部', location: '北京', job_type: 'full_time', is_active: true },
  { id: 3, title_zh: '品牌营销总监', channel: 'social', department: '市场部', location: '上海', job_type: 'full_time', is_active: true },
  { id: 4, title_zh: '前端开发工程师', channel: 'social', department: '技术部', location: '上海', job_type: 'full_time', is_active: true },
  { id: 5, title_zh: '管理培训生', channel: 'campus', department: '综合管理', location: '全国', job_type: 'full_time', is_active: true },
  { id: 6, title_zh: '测试开发工程师', channel: 'campus', department: '研发部', location: '上海', job_type: 'full_time', is_active: true },
];

export function RecruitmentPage() {
  const [recruitments] = useState(mockRecruitments);
  const [modalOpen, setModalOpen] = useState(false);
  const [form] = Form.useForm();

  const columns: ColumnsType<RecruitmentRecord> = [
    { title: 'ID', dataIndex: 'id', width: 60 },
    { title: '职位名称', dataIndex: 'title_zh' },
    { title: '渠道', dataIndex: 'channel', render: (v: string) => <Tag color={v === 'social' ? 'blue' : 'green'}>{v === 'social' ? '社招' : '校招'}</Tag> },
    { title: '部门', dataIndex: 'department' },
    { title: '地点', dataIndex: 'location' },
    { title: '类型', dataIndex: 'job_type', render: (v: string) => v === 'full_time' ? '全职' : '兼职' },
    { title: '状态', dataIndex: 'is_active', render: (v: boolean) => <Tag color={v ? 'green' : 'red'}>{v ? '招聘中' : '已关闭'}</Tag> },
    {
      title: '操作',
      width: 150,
      render: () => (
        <Space>
          <Button type="link" size="small" icon={<EditOutlined />}>编辑</Button>
          <Popconfirm title="确认删除？" onConfirm={() => message.success('已删除')}>
            <Button type="link" size="small" danger icon={<DeleteOutlined />}>删除</Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <Card
      title="招聘管理"
      extra={<Button type="primary" icon={<PlusOutlined />} onClick={() => { form.resetFields(); setModalOpen(true); }}>新增职位</Button>}
    >
      <Table columns={columns} dataSource={recruitments} rowKey="id" pagination={{ pageSize: 10 }} />

      <Modal title="新增职位" open={modalOpen} width={600} onOk={() => { message.success('操作成功'); setModalOpen(false); }} onCancel={() => setModalOpen(false)}>
        <Form form={form} layout="vertical">
          <Form.Item name="title_zh" label="中文职位名称" rules={[{ required: true }]}>
            <Input placeholder="请输入职位名称" />
          </Form.Item>
          <Form.Item name="channel" label="招聘渠道" rules={[{ required: true }]}>
            <Select placeholder="请选择渠道">
              <Select.Option value="social">社会招聘</Select.Option>
              <Select.Option value="campus">校园招聘</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item name="department" label="部门" rules={[{ required: true }]}>
            <Input placeholder="请输入部门" />
          </Form.Item>
          <Form.Item name="location" label="工作地点" rules={[{ required: true }]}>
            <Input placeholder="请输入工作地点" />
          </Form.Item>
          <Form.Item name="job_type" label="工作类型" initialValue="full_time">
            <Select placeholder="请选择类型">
              <Select.Option value="full_time">全职</Select.Option>
              <Select.Option value="part_time">兼职</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item name="salary_range" label="薪资范围">
            <Space>
              <InputNumber placeholder="最低" min={0} addonAfter="K" />
              <span>-</span>
              <InputNumber placeholder="最高" min={0} addonAfter="K" />
            </Space>
          </Form.Item>
          <Form.Item name="is_active" label="招聘状态" valuePropName="checked" initialValue={true}>
            <Switch checkedChildren="招聘中" unCheckedChildren="已关闭" />
          </Form.Item>
        </Form>
      </Modal>
    </Card>
  );
}
