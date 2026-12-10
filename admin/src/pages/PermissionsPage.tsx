import { useCallback, useEffect, useState } from 'react';
import { Card, Table, Button, Space, Tag, Modal, Form, Input, Select, message, Popconfirm, Spin } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import request from '@/utils/request';

interface PermissionRecord {
  id: number;
  name: string;
  code: string;
  module?: string;
  description?: string;
}

const moduleOptions = [
  { label: '内容管理', value: 'content' },
  { label: '用户管理', value: 'user' },
  { label: '角色权限', value: 'role' },
  { label: '合作管理', value: 'franchise' },
  { label: '系统设置', value: 'system' },
];

export function PermissionsPage() {
  const [permissions, setPermissions] = useState<PermissionRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [form] = Form.useForm();

  const loadPermissions = useCallback(async () => {
    setLoading(true);
    try {
      const res = await request.get<{ items: PermissionRecord[] }>('/permissions');
      const permData = res as any; setPermissions(Array.isArray(permData) ? permData : (permData?.items || []));
    } catch (error) {
      message.error('加载权限列表失败');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void loadPermissions(); }, [loadPermissions]);

  const columns: ColumnsType<PermissionRecord> = [
    { title: 'ID', dataIndex: 'id', width: 60 },
    { title: '权限名称', dataIndex: 'name' },
    { title: '权限编码', dataIndex: 'code', render: (v: string) => <Tag>{v}</Tag> },
    { title: '所属模块', dataIndex: 'module', render: (v: string) => moduleOptions.find(m => m.value === v)?.label || v || '-' },
    { title: '描述', dataIndex: 'description', ellipsis: true },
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

  const handleOpen = (record?: PermissionRecord) => {
    setEditingId(record?.id ?? null);
    form.resetFields();
    if (record) {
      form.setFieldsValue({
        name: record.name,
        code: record.code,
        module: record.module || '',
        description: record.description || '',
      });
    }
    setModalOpen(true);
  };

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      setSubmitting(true);
      if (editingId) {
        await request.patch(`/permissions/${editingId}`, values);
      } else {
        await request.post('/permissions', values);
      }
      message.success(editingId ? '权限已更新' : '权限已创建');
      setModalOpen(false);
      await loadPermissions();
    } catch (error) {
      message.error('操作失败');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await request.delete(`/permissions/${id}`);
      message.success('已删除');
      await loadPermissions();
    } catch (error) {
      message.error('删除失败');
    }
  };

  return (
    <Card
      title="权限管理"
      extra={<Button type="primary" icon={<PlusOutlined />} onClick={() => handleOpen()}>新增权限</Button>}
    >
      <Spin spinning={loading}>
        <Table columns={columns} dataSource={permissions} rowKey="id" pagination={{ pageSize: 10 }} />
      </Spin>
      <Modal
        title={editingId ? '编辑权限' : '新增权限'}
        open={modalOpen}
        width={500}
        onOk={handleSubmit}
        confirmLoading={submitting}
        onCancel={() => setModalOpen(false)}
      >
        <Form form={form} layout="vertical">
          <Form.Item name="name" label="权限名称" rules={[{ required: true, message: '请输入权限名称' }]}>
            <Input placeholder="如：产品管理" />
          </Form.Item>
          <Form.Item name="code" label="权限编码" rules={[{ required: true, message: '请输入权限编码' }]}>
            <Input placeholder="如：product:manage" disabled={!!editingId} />
          </Form.Item>
          <Form.Item name="module" label="所属模块">
            <Select placeholder="请选择模块" allowClear>
              {moduleOptions.map(m => <Select.Option key={m.value} value={m.value}>{m.label}</Select.Option>)}
            </Select>
          </Form.Item>
          <Form.Item name="description" label="描述">
            <Input.TextArea rows={2} placeholder="请输入权限描述" />
          </Form.Item>
        </Form>
      </Modal>
    </Card>
  );
}
