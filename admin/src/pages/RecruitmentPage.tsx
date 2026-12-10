import { useCallback, useEffect, useState } from 'react';
import { Card, Table, Button, Space, Tag, Modal, Form, Input, InputNumber, Select, Switch, message, Popconfirm, Spin } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import {
  contentApi,
  getErrorMessage,
  type AdminRecruitment,
} from '@/api/content';

interface RecruitmentFormValues {
  title_zh: string;
  title_en?: string;
  channel: string;
  job_type: string;
  department?: string;
  location?: string;
  experience_years: number;
  salary_min?: number;
  salary_max?: number;
  responsibilities_zh?: string;
  requirements_zh?: string;
  is_active?: boolean;
}

export function RecruitmentPage() {
  const [recruitments, setRecruitments] = useState<AdminRecruitment[]>([]);
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [form] = Form.useForm<RecruitmentFormValues>();

  const loadRecruitments = useCallback(async () => {
    setLoading(true);
    try {
      const list = await contentApi.listRecruitments();
      setRecruitments(list.items);
    } catch (error) {
      message.error(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void loadRecruitments(); }, [loadRecruitments]);

  const columns: ColumnsType<AdminRecruitment> = [
    { title: 'ID', dataIndex: 'id', width: 60 },
    { title: '职位', dataIndex: 'title_zh' },
    { title: '渠道', dataIndex: 'channel' },
    { title: '类型', dataIndex: 'job_type' },
    { title: '部门', dataIndex: 'department' },
    { title: '地点', dataIndex: 'location' },
    { title: '经验(年)', dataIndex: 'experience_years', width: 90 },
    { title: '薪资', render: (_, r) => r.salary_min || r.salary_max ? `${r.salary_min ?? ''}-${r.salary_max ?? ''}` : '-' },
    { title: '状态', dataIndex: 'is_active', render: (v: boolean) => <Tag color={v ? 'green' : 'default'}>{v ? '招聘中' : '已关闭'}</Tag> },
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
        channel: record.channel || '',
        job_type: record.job_type || '',
        department: record.department || '',
        location: record.location || '',
        experience_years: record.experience_years ?? 0,
        salary_min: record.salary_min,
        salary_max: record.salary_max,
        responsibilities_zh: record.responsibilities_zh || '',
        requirements_zh: record.requirements_zh || '',
        is_active: record.is_active,
      });
    } else {
      form.setFieldsValue({ is_active: true, experience_years: 0, channel: '', job_type: '' });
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
        experience_years: values.experience_years,
        salary_min: values.salary_min,
        salary_max: values.salary_max,
        responsibilities_zh: values.responsibilities_zh || '',
        requirements_zh: values.requirements_zh || '',
        is_active: values.is_active !== false,
      };
      if (editingId) {
        await contentApi.updateRecruitment(editingId, payload);
      } else {
        await contentApi.createRecruitment(payload);
      }
      message.success(editingId ? '职位已更新' : '职位已发布');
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
      message.success('已删除');
      await loadRecruitments();
    } catch (error) {
      message.error(getErrorMessage(error));
    }
  };

  return (
    <Card
      title="招聘管理"
      extra={<Button type="primary" icon={<PlusOutlined />} onClick={() => handleOpen()}>发布职位</Button>}
    >
      <Spin spinning={loading}>
        <Table columns={columns} dataSource={recruitments} rowKey="id" pagination={{ pageSize: 10 }} />
      </Spin>
      <Modal
        title={editingId ? '编辑职位' : '发布职位'}
        open={modalOpen}
        width={600}
        onOk={handleSubmit}
        confirmLoading={submitting}
        onCancel={() => setModalOpen(false)}
      >
        <Form form={form} layout="vertical">
          <Form.Item name="title_zh" label="职位名称" rules={[{ required: true, message: '请输入职位名称' }]}>
            <Input placeholder="请输入职位名称" />
          </Form.Item>
          <Form.Item name="title_en" label="英文名称">
            <Input placeholder="请输入英文名称" />
          </Form.Item>
          <Form.Item name="channel" label="招聘渠道" rules={[{ required: true, message: '请输入招聘渠道' }]}>
            <Input placeholder="如：官网、BOSS直聘" />
          </Form.Item>
          <Form.Item name="job_type" label="职位类型" rules={[{ required: true, message: '请输入职位类型' }]}>
            <Select placeholder="请选择">
              <Select.Option value="full-time">全职</Select.Option>
              <Select.Option value="part-time">兼职</Select.Option>
              <Select.Option value="internship">实习</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item name="department" label="所属部门">
            <Input placeholder="如：技术部" />
          </Form.Item>
          <Form.Item name="location" label="工作地点">
            <Input placeholder="如：宁波" />
          </Form.Item>
          <Form.Item name="experience_years" label="经验要求(年)" initialValue={0}>
            <InputNumber min={0} style={{ width: '100%' }} />
          </Form.Item>
          <Space style={{ width: '100%' }}>
            <Form.Item name="salary_min" label="最低薪资">
              <InputNumber min={0} placeholder="最低" style={{ width: 140 }} />
            </Form.Item>
            <Form.Item name="salary_max" label="最高薪资">
              <InputNumber min={0} placeholder="最高" style={{ width: 140 }} />
            </Form.Item>
          </Space>
          <Form.Item name="responsibilities_zh" label="岗位职责">
            <Input.TextArea rows={3} placeholder="请输入岗位职责" />
          </Form.Item>
          <Form.Item name="requirements_zh" label="任职要求">
            <Input.TextArea rows={2} placeholder="请输入任职要求" />
          </Form.Item>
          <Form.Item name="is_active" label="招聘状态" valuePropName="checked">
            <Switch checkedChildren="招聘中" unCheckedChildren="已关闭" />
          </Form.Item>
        </Form>
      </Modal>
    </Card>
  );
}
