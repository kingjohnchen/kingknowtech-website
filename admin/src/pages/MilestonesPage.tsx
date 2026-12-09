import { useCallback, useEffect, useState } from 'react';
import { Card, Table, Button, Space, Tag, Modal, Form, Input, InputNumber, Switch, message, Popconfirm } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import {
  contentApi,
  getErrorMessage,
  isDemoMode,
  type AdminMilestone,
} from '@/api/content';

interface MilestoneFormValues {
  event_date: string;
  title_zh: string;
  title_en: string;
  description_zh?: string;
  description_en?: string;
  image_url?: string;
  sort_order?: number;
  is_active?: boolean;
}

const mockMilestones: AdminMilestone[] = [
  { id: 1, event_date: '2018-03', title_zh: '公司成立', title_en: 'Company Founded', description_zh: '金知科技在上海正式注册成立，开启数字化转型服务之路', sort_order: 1, is_active: true },
  { id: 2, event_date: '2019-06', title_zh: '首个智能制造项目交付', title_en: 'First Smart Manufacturing Project Delivered', description_zh: '为大型制造企业交付MES系统，实现生产全流程数字化', sort_order: 2, is_active: true },
  { id: 3, event_date: '2020-09', title_zh: '获得A轮融资', title_en: 'Series A Funding Secured', description_zh: '完成数千万元A轮融资，加速产品研发与市场拓展', sort_order: 3, is_active: true },
  { id: 4, event_date: '2021-04', title_zh: '物联网平台上线', title_en: 'IoT Platform Launched', description_zh: '自主研发的企业级物联网平台正式发布，服务百余家客户', sort_order: 4, is_active: true },
  { id: 5, event_date: '2022-08', title_zh: '全国门店突破50家', title_en: '50 Stores Nationwide', description_zh: '连锁门店网络覆盖全国主要城市，服务体系全面升级', sort_order: 5, is_active: true },
  { id: 6, event_date: '2023-11', title_zh: '光储充一体化方案发布', title_en: 'Solar-Storage-Charging Solution Released', description_zh: '推出绿色能源综合解决方案，助力双碳目标实现', sort_order: 6, is_active: true },
];

export function MilestonesPage() {
  const [milestones, setMilestones] = useState<AdminMilestone[]>([]);
  const [total, setTotal] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [form] = Form.useForm<MilestoneFormValues>();

  const loadMilestones = useCallback(async () => {
    try {
      if (isDemoMode()) {
        setMilestones(mockMilestones);
        setTotal(mockMilestones.length);
        return;
      }
      const list = await contentApi.listMilestones();
      setMilestones(list.items);
      setTotal(list.total);
    } catch (error) {
      message.error(getErrorMessage(error));
    }
  }, []);

  useEffect(() => { void loadMilestones(); }, [loadMilestones]);

  const columns: ColumnsType<AdminMilestone> = [
    { title: 'ID', dataIndex: 'id', width: 60 },
    { title: '时间', dataIndex: 'event_date', width: 100 },
    { title: '标题', dataIndex: 'title_zh' },
    { title: '描述', dataIndex: 'description_zh', ellipsis: true },
    { title: '排序', dataIndex: 'sort_order', width: 60 },
    { title: '状态', dataIndex: 'is_active', render: (v: boolean) => <Tag color={v ? 'green' : 'red'}>{v ? '显示' : '隐藏'}</Tag> },
    {
      title: '操作',
      width: 150,
      render: (_, record) => (
        <Space>
          <Button type="link" size="small" icon={<EditOutlined />} onClick={() => handleOpen(record)}>编辑</Button>
          <Popconfirm title="确认删除？" onConfirm={() => handleDelete(record.id)}>
            <Button type="link" size="small" danger icon={<DeleteOutlined />}>删除</Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  const handleOpen = (record?: AdminMilestone) => {
    setEditingId(record?.id ?? null);
    form.resetFields();
    if (record) {
      form.setFieldsValue({
        event_date: record.event_date,
        title_zh: record.title_zh,
        title_en: record.title_en || '',
        description_zh: record.description_zh || '',
        description_en: record.description_en || '',
        image_url: record.image_url || '',
        sort_order: record.sort_order ?? 0,
        is_active: record.is_active,
      });
    } else {
      form.setFieldsValue({ is_active: true, sort_order: 0 });
    }
    setModalOpen(true);
  };

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      setSubmitting(true);
      const payload = {
        event_date: values.event_date,
        title_zh: values.title_zh,
        title_en: values.title_en || '',
        description_zh: values.description_zh || '',
        description_en: values.description_en || '',
        image_url: values.image_url || '',
        sort_order: values.sort_order ?? 0,
        is_active: values.is_active !== false,
      };
      if (editingId) {
        await contentApi.updateMilestone(editingId, payload);
      } else {
        await contentApi.createMilestone(payload);
      }
      message.success(editingId ? '里程碑已更新' : '里程碑已新增');
      setModalOpen(false);
      await loadMilestones();
    } catch (error) {
      message.error(getErrorMessage(error));
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await contentApi.deleteMilestone(id);
      message.success('里程碑已删除');
      await loadMilestones();
    } catch (error) {
      message.error(getErrorMessage(error));
    }
  };

  return (
    <Card
      title="发展历程管理"
      extra={<Button type="primary" icon={<PlusOutlined />} onClick={() => handleOpen()}>新增里程碑</Button>}
    >
      <Table
        columns={columns}
        dataSource={milestones}
        rowKey="id"
        pagination={{ total, showTotal: (t) => `共 ${t} 条`, pageSize: 10 }}
      />
      <Modal
        title={editingId ? '编辑里程碑' : '新增里程碑'}
        open={modalOpen}
        width={600}
        confirmLoading={submitting}
        onOk={handleSubmit}
        onCancel={() => setModalOpen(false)}
      >
        <Form form={form} layout="vertical">
          <Form.Item name="event_date" label="时间" rules={[{ required: true, message: '请输入时间（如 2024-01）' }]}>
            <Input placeholder="例如：2024-01" />
          </Form.Item>
          <Form.Item name="title_zh" label="中文标题" rules={[{ required: true, message: '请输入中文标题' }]}>
            <Input placeholder="请输入里程碑标题" />
          </Form.Item>
          <Form.Item name="title_en" label="英文标题" rules={[{ required: true, message: '请输入英文标题' }]}>
            <Input placeholder="请输入英文标题" />
          </Form.Item>
          <Form.Item name="description_zh" label="中文描述">
            <Input.TextArea rows={3} placeholder="请输入描述内容" />
          </Form.Item>
          <Form.Item name="image_url" label="图片URL">
            <Input placeholder="可选，输入图片地址" />
          </Form.Item>
          <Form.Item name="sort_order" label="排序值" initialValue={0}>
            <InputNumber min={0} style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item name="is_active" label="显示状态" valuePropName="checked" initialValue={true}>
            <Switch checkedChildren="显示" unCheckedChildren="隐藏" />
          </Form.Item>
        </Form>
      </Modal>
    </Card>
  );
}
