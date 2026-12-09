import { useCallback, useEffect, useState } from 'react';
import { Card, Table, Button, Space, Tag, Modal, Form, Input, InputNumber, Select, Switch, message, Popconfirm } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import {
  contentApi,
  getErrorMessage,
  isDemoMode,
  type AdminRecruitment,
} from '@/api/content';

interface RecruitmentFormValues {
  title_zh: string;
  title_en: string;
  channel: string;
  job_type: string;
  department?: string;
  location?: string;
  education?: string;
  experience_years?: number;
  salary_min?: number;
  salary_max?: number;
  responsibilities_zh?: string;
  requirements_zh?: string;
  is_active?: boolean;
}

const mockRecruitments: AdminRecruitment[] = [
  { id: 1, title_zh: '高级后端开发工程师', title_en: 'Senior Backend Engineer', channel: 'social', job_type: 'full_time', department: '生产部', location: '上海', education: '本科', experience_years: 5, salary_min: 25000, salary_max: 40000, is_active: true },
  { id: 2, title_zh: '网点运营经理', title_en: 'Store Operations Manager', channel: 'social', job_type: 'full_time', department: '运营部', location: '北京', education: '大专', experience_years: 3, salary_min: 15000, salary_max: 25000, is_active: true },
  { id: 3, title_zh: '品牌营销总监', title_en: 'Brand Marketing Director', channel: 'social', job_type: 'full_time', department: '市场部', location: '上海', education: '本科', experience_years: 8, salary_min: 30000, salary_max: 50000, is_active: true },
  { id: 4, title_zh: '前端开发工程师', title_en: 'Frontend Developer', channel: 'social', job_type: 'full_time', department: '技术部', location: '上海', education: '本科', experience_years: 3, salary_min: 20000, salary_max: 35000, is_active: true },
  { id: 5, title_zh: '管理培训生', title_en: 'Management Trainee', channel: 'campus', job_type: 'full_time', department: '综合管理', location: '全国', education: '硕士', experience_years: 0, salary_min: 12000, salary_max: 18000, is_active: true },
  { id: 6, title_zh: '测试开发工程师', title_en: 'QA Engineer', channel: 'campus', job_type: 'full_time', department: '研发部', location: '上海', education: '本科', experience_years: 0, salary_min: 15000, salary_max: 22000, is_active: true },
];

export function RecruitmentPage() {
  const [recruitments, setRecruitments] = useState<AdminRecruitment[]>([]);
  const [total, setTotal] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [form] = Form.useForm<RecruitmentFormValues>();

  const loadRecruitments = useCallback(async () => {
    try {
      if (isDemoMode()) {
        setRecruitments(mockRecruitments);
        setTotal(mockRecruitments.length);
        return;
      }
      const list = await contentApi.listRecruitments();
      setRecruitments(list.items);
      setTotal(list.total);
    } catch (error) {
      message.error(getErrorMessage(error));
    }
  }, []);

  useEffect(() => { void loadRecruitments(); }, [loadRecruitments]);

  const columns: ColumnsType<AdminRecruitment> = [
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

  const handleOpen = (record?: AdminRecruitment) => {
    setEditingId(record?.id ?? null);
    form.resetFields();
    if (record) {
      form.setFieldsValue({
        title_zh: record.title_zh,
        title_en: record.title_en || '',
        channel: record.channel,
        job_type: record.job_type,
        department: record.department || '',
        location: record.location || '',
        education: record.education || '',
        experience_years: record.experience_years ?? 0,
        salary_min: record.salary_min ? Number(record.salary_min) : undefined,
        salary_max: record.salary_max ? Number(record.salary_max) : undefined,
        responsibilities_zh: record.responsibilities_zh || '',
        requirements_zh: record.requirements_zh || '',
        is_active: record.is_active,
      });
    } else {
      form.setFieldsValue({ is_active: true, job_type: 'full_time', channel: 'social', experience_years: 0 });
    }
    setModalOpen(true);
  };

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      setSubmitting(true);
      const payload = {
        title_zh: values.title_zh,
        title_en: values.title_en || '',
        channel: values.channel,
        job_type: values.job_type,
        department: values.department || '',
        location: values.location || '',
        education: values.education || '',
        experience_years: values.experience_years ?? 0,
        salary_min: values.salary_min ?? undefined,
        salary_max: values.salary_max ?? undefined,
        responsibilities_zh: values.responsibilities_zh || '',
        responsibilities_en: '',
        requirements_zh: values.requirements_zh || '',
        requirements_en: '',
        benefits_zh: '',
        benefits_en: '',
        is_active: values.is_active !== false,
      };
      if (editingId) {
        await contentApi.updateRecruitment(editingId, payload);
      } else {
        await contentApi.createRecruitment(payload);
      }
      message.success(editingId ? '职位已更新' : '职位已新增');
      setModalOpen(false);
      await loadRecruitments();
    } catch (error) {
      message.error(getErrorMessage(error));
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await contentApi.deleteRecruitment(id);
      message.success('职位已删除');
      await loadRecruitments();
    } catch (error) {
      message.error(getErrorMessage(error));
    }
  };

  return (
    <Card
      title="招聘管理"
      extra={<Button type="primary" icon={<PlusOutlined />} onClick={() => handleOpen()}>新增职位</Button>}
    >
      <Table
        columns={columns}
        dataSource={recruitments}
        rowKey="id"
        pagination={{ total, showTotal: (t) => `共 ${t} 条`, pageSize: 10 }}
      />
      <Modal
        title={editingId ? '编辑职位' : '新增职位'}
        open={modalOpen}
        width={600}
        confirmLoading={submitting}
        onOk={handleSubmit}
        onCancel={() => setModalOpen(false)}
      >
        <Form form={form} layout="vertical">
          <Form.Item name="title_zh" label="中文职位名称" rules={[{ required: true, message: '请输入职位名称' }]}>
            <Input placeholder="请输入职位名称" />
          </Form.Item>
          <Form.Item name="title_en" label="英文职位名称" rules={[{ required: true, message: '请输入英文职位名称' }]}>
            <Input placeholder="请输入英文职位名称" />
          </Form.Item>
          <Form.Item name="channel" label="招聘渠道" rules={[{ required: true }]}>
            <Select placeholder="请选择渠道">
              <Select.Option value="social">社会招聘</Select.Option>
              <Select.Option value="campus">校园招聘</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item name="department" label="部门">
            <Input placeholder="请输入部门" />
          </Form.Item>
          <Form.Item name="location" label="工作地点">
            <Input placeholder="请输入工作地点" />
          </Form.Item>
          <Form.Item name="job_type" label="工作类型" initialValue="full_time">
            <Select>
              <Select.Option value="full_time">全职</Select.Option>
              <Select.Option value="part_time">兼职</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item name="salary_min" label="最低薪资(K)">
            <InputNumber min={0} style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item name="salary_max" label="最高薪资(K)">
            <InputNumber min={0} style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item name="responsibilities_zh" label="岗位职责">
            <Input.TextArea rows={2} placeholder="请输入岗位职责" />
          </Form.Item>
          <Form.Item name="requirements_zh" label="任职要求">
            <Input.TextArea rows={2} placeholder="请输入任职要求" />
          </Form.Item>
          <Form.Item name="is_active" label="招聘状态" valuePropName="checked" initialValue={true}>
            <Switch checkedChildren="招聘中" unCheckedChildren="已关闭" />
          </Form.Item>
        </Form>
      </Modal>
    </Card>
  );
}
