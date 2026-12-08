import { useState } from 'react';
import { Card, Table, Button, Space, Tag, Modal, Form, Input, Switch, message, Popconfirm } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';

interface CaseRecord {
  id: number;
  title_zh: string;
  description_zh: string;
  is_active: boolean;
  sort_order: number;
  created_at: string;
}

const mockCases: CaseRecord[] = [
  { id: 1, title_zh: '制造企业数字化转型', description_zh: '为客户构建覆盖生产、供应链与质量管理的数字化平台，实现业务流程全面打通。', is_active: true, sort_order: 1, created_at: '2026-06-01' },
  { id: 2, title_zh: '金融机构云平台建设', description_zh: '助力客户完成核心业务系统云化改造，构建高可用、高安全的混合云架构。', is_active: true, sort_order: 2, created_at: '2026-05-15' },
  { id: 3, title_zh: '连锁零售数据中台', description_zh: '整合线上线下全渠道数据，构建统一的数据资产平台与智能分析体系。', is_active: true, sort_order: 3, created_at: '2026-05-01' },
  { id: 4, title_zh: '智慧政务平台', description_zh: '打造一体化政务服务与协同办公平台，实现业务流程电子化与数据共享。', is_active: true, sort_order: 4, created_at: '2026-04-15' },
  { id: 5, title_zh: '医疗信息系统集成', description_zh: '打通集团下属多家医院的信息系统，建立统一的数据标准与集成平台。', is_active: true, sort_order: 5, created_at: '2026-04-01' },
  { id: 6, title_zh: '智慧校园建设', description_zh: '构建覆盖教学、管理与服务的智慧校园生态，融合在线教学与学情分析。', is_active: true, sort_order: 6, created_at: '2026-03-15' },
];

export function CasesPage() {
  const [cases] = useState(mockCases);
  const [modalOpen, setModalOpen] = useState(false);
  const [form] = Form.useForm();

  const columns: ColumnsType<CaseRecord> = [
    { title: 'ID', dataIndex: 'id', width: 60 },
    { title: '案例标题', dataIndex: 'title_zh' },
    { title: '描述', dataIndex: 'description_zh', ellipsis: true },
    { title: '状态', dataIndex: 'is_active', render: (v: boolean) => <Tag color={v ? 'green' : 'red'}>{v ? '显示' : '隐藏'}</Tag> },
    { title: '排序', dataIndex: 'sort_order', width: 60 },
    { title: '创建日期', dataIndex: 'created_at' },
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
      title="案例管理"
      extra={<Button type="primary" icon={<PlusOutlined />} onClick={() => { form.resetFields(); setModalOpen(true); }}>新增案例</Button>}
    >
      <Table columns={columns} dataSource={cases} rowKey="id" pagination={{ pageSize: 10 }} />

      <Modal title="新增案例" open={modalOpen} width={600} onOk={() => { message.success('操作成功'); setModalOpen(false); }} onCancel={() => setModalOpen(false)}>
        <Form form={form} layout="vertical">
          <Form.Item name="title_zh" label="中文标题" rules={[{ required: true }]}>
            <Input placeholder="请输入案例标题" />
          </Form.Item>
          <Form.Item name="title_en" label="英文标题">
            <Input placeholder="请输入英文标题" />
          </Form.Item>
          <Form.Item name="description_zh" label="中文描述">
            <Input.TextArea rows={3} placeholder="请输入案例描述" />
          </Form.Item>
          <Form.Item name="is_active" label="显示状态" valuePropName="checked" initialValue={true}>
            <Switch checkedChildren="显示" unCheckedChildren="隐藏" />
          </Form.Item>
          <Form.Item name="sort_order" label="排序值" initialValue={0}>
            <Input type="number" min={0} />
          </Form.Item>
        </Form>
      </Modal>
    </Card>
  );
}
